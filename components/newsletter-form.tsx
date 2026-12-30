"use client";

import { useActionState } from "react";
import { ArrowRight } from "lucide-react";
import { joinNewsletter, type NewsletterState } from "@/app/contact/actions";

export function NewsletterForm() {
  const [state, action, pending] = useActionState<NewsletterState, FormData>(joinNewsletter, {
    status: "idle",
  });

  if (state.status === "sent") {
    return <p role="status" className="mt-8 font-medium">Thanks, you are on the list.</p>;
  }

  return (
    <form action={action} noValidate className="mt-8">
      <label htmlFor="newsletter-email" className="font-medium">
        Get our newsletter
      </label>
      <div className="mt-3 flex rounded-full bg-white/10 p-1.5 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-marigold">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your email"
          required
          defaultValue={state.email}
          aria-invalid={state.status === "error"}
          aria-describedby={state.message ? "newsletter-message" : undefined}
          className="min-w-0 flex-1 bg-transparent px-4 outline-none placeholder:text-white/70"
        />
        <button
          type="submit"
          disabled={pending}
          aria-label="Sign up"
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-marigold text-pine disabled:cursor-wait disabled:opacity-60"
        >
          <ArrowRight className="size-5" aria-hidden />
        </button>
      </div>
      <input name="company_site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <p id="newsletter-message" role="alert" className="mt-3 text-sm empty:hidden">
        {state.message}
      </p>
    </form>
  );
}
