"use server";

import { services } from "@/lib/services";
import { site } from "@/lib/site";

export type QuoteState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: { name?: string; email?: string; details?: string };
  values?: { name: string; email: string; details: string; services: string[] };
};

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

  const known = services.map((s) => s.name);
  const values = {
    name: text(data, "name", 120).replace(/[\r\n]+/g, " "),
    email: text(data, "email", 200),
    details: text(data, "details", 4000),
    services: data.getAll("services").map(String).filter((s) => known.includes(s)),
  };

  const errors: QuoteState["errors"] = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter an email address like name@company.com.";
  if (!values.details) errors.details = "Tell us a little about the project.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  const { RESEND_API_KEY, QUOTE_TO, QUOTE_FROM } = process.env;
  const other = site.email ? ` Please email ${site.email} instead.` : " Please try again later.";

  if (!RESEND_API_KEY || !QUOTE_TO || !QUOTE_FROM) {
    console.error("Quote form: set RESEND_API_KEY, QUOTE_TO and QUOTE_FROM to receive enquiries.");
    return { status: "error", message: `Your message was not sent. This form is not connected yet.${other}`, values };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: QUOTE_FROM,
        to: QUOTE_TO,
        reply_to: values.email,
        subject: `Quote request from ${values.name}`,
        text: `Name: ${values.name}\nEmail: ${values.email}\nServices: ${values.services.join(", ") || "Not chosen"}\n\n${values.details}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend answered ${response.status}`);
  } catch (error) {
    console.error("Quote form:", error);
    return { status: "error", message: `Your message was not sent.${other}`, values };
  }

  return { status: "sent" };
}
