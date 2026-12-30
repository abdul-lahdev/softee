"use server";

import { quoteOptions } from "@/lib/services";
import { site } from "@/lib/site";

export type QuoteState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: { name?: string; email?: string; details?: string };
  values?: { name: string; email: string; details: string; services: string[] };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (data: FormData, key: string, max: number) =>
  String(data.get(key) ?? "").trim().slice(0, max);

/**
 * Emails the quote request through Resend. Needs RESEND_API_KEY, QUOTE_TO and
 * QUOTE_FROM (see .env.example). Until they are set the visitor is told the
 * message was not sent, so no enquiry is lost silently.
 */
export async function requestQuote(_: QuoteState, data: FormData): Promise<QuoteState> {
  // Bots fill this hidden field. People never see it.
  if (data.get("company_site")) return { status: "sent" };

  const values = {
    name: text(data, "name", 120).replace(/[\r\n]+/g, " "),
    email: text(data, "email", 200),
    details: text(data, "details", 4000),
    services: data.getAll("services").map(String).filter((s) => quoteOptions.includes(s)),
  };

  const errors: QuoteState["errors"] = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!emailPattern.test(values.email))
    errors.email = "Enter an email address like name@company.com.";
  if (!values.details) errors.details = "Tell us a little about the project.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  // Never send visitors to a dummy address.
  const other =
    site.email && !site.placeholder ? ` Please email ${site.email} instead.` : " Please try again later.";

  const result = await sendEmail({
    reply_to: values.email,
    subject: `Quote request from ${values.name}`,
    text: `Name: ${values.name}\nEmail: ${values.email}\nServices: ${values.services.join(", ") || "Not chosen"}\n\n${values.details}`,
  });
  if (result === "sent") return { status: "sent" };
  const reason = result === "unconnected" ? " This form is not connected yet." : "";
  return { status: "error", message: `Your message was not sent.${reason}${other}`, values };
}

export type NewsletterState = { status: "idle" | "sent" | "error"; message?: string; email?: string };

/** Newsletter sign-ups arrive in the same inbox as quote requests. */
export async function joinNewsletter(_: NewsletterState, data: FormData): Promise<NewsletterState> {
  if (data.get("company_site")) return { status: "sent" };

  const email = text(data, "email", 200);
  if (!emailPattern.test(email))
    return { status: "error", message: "Enter an email address like name@company.com.", email };

  const result = await sendEmail({
    reply_to: email,
    subject: "Newsletter sign-up",
    text: `Please add ${email} to the newsletter.`,
  });
  if (result === "sent") return { status: "sent" };
  return {
    status: "error",
    message:
      result === "unconnected"
        ? "You were not signed up. The newsletter is not connected yet."
        : "You were not signed up. Please try again later.",
    email,
  };
}

async function sendEmail(mail: { reply_to: string; subject: string; text: string }) {
  const { RESEND_API_KEY, QUOTE_TO, QUOTE_FROM } = process.env;
  if (!RESEND_API_KEY || !QUOTE_TO || !QUOTE_FROM) {
    console.error("Forms: set RESEND_API_KEY, QUOTE_TO and QUOTE_FROM to receive messages.");
    return "unconnected";
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: QUOTE_FROM, to: QUOTE_TO, ...mail }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend answered ${response.status}`);
  } catch (error) {
    console.error("Forms:", error);
    return "failed";
  }
  return "sent";
}
