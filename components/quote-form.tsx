"use client";

import { useActionState, useId } from "react";
import { ChevronDown, CircleAlert, CircleCheck } from "lucide-react";
import { requestQuote, type QuoteState } from "@/app/contact/actions";
import { quoteOptions } from "@/lib/services";
import { PillLabel } from "./pill-link";

const field =
  "mt-2 block w-full rounded-2xl border border-pine/35 bg-white px-4 py-3 outline-none transition-colors focus:border-pine focus:ring-2 focus:ring-pine";

/** `compact` is the short version in the hero: one dropdown and tighter spacing. */
export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const id = useId();
  const [state, action, pending] = useActionState<QuoteState, FormData>(requestQuote, {
    status: "idle",
  });
  const { errors, values } = state;

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-panel bg-white p-10">
        <CircleCheck className="size-10" aria-hidden />
        <p className="mt-4 font-display text-3xl font-semibold tracking-tight">Message sent</p>
        <p className="mt-2 text-lg text-pine-soft">We will reply to the email address you gave us.</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className={`rounded-panel bg-white p-6 ${compact ? "space-y-4 sm:p-8" : "space-y-6 sm:p-10"}`}>
      {!compact && (
        <fieldset>
          <legend className="font-medium">What do you need?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {quoteOptions.map((name) => (
              <label
                key={name}
                className="cursor-pointer rounded-full border border-pine/35 px-4 py-2 transition-colors hover:bg-mist has-checked:border-pine has-checked:bg-pine has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-marigold"
              >
                <input
                  type="checkbox"
                  name="services"
                  value={name}
                  defaultChecked={values?.services.includes(name)}
                  className="sr-only"
                />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className={`grid sm:grid-cols-2 ${compact ? "gap-4" : "gap-6"}`}>
        <label className="block font-medium">
          {compact ? "Full name" : "Your name"}
          <input
            name="name"
            autoComplete="name"
            required
            defaultValue={values?.name}
            aria-invalid={!!errors?.name}
            aria-describedby={errors?.name ? `${id}-name` : undefined}
            className={field}
          />
          <FieldError id={`${id}-name`} text={errors?.name} />
        </label>
        <label className="block font-medium">
          {compact ? "Work email" : "Email"}
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={values?.email}
            aria-invalid={!!errors?.email}
            aria-describedby={errors?.email ? `${id}-email` : undefined}
            className={field}
          />
          <FieldError id={`${id}-email`} text={errors?.email} />
        </label>
      </div>

      {compact && (
        <label className="block font-medium">
          Service
          <span className="relative block">
            {/* The key restores the choice after React resets the form. */}
            <select
              key={values?.services[0]}
              name="services"
              defaultValue={values?.services[0] ?? ""}
              className={`${field} appearance-none pr-12`}
            >
              <option value="">Choose a service</option>
              {quoteOptions.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2" />
          </span>
        </label>
      )}

      <label className="block font-medium">
        {compact ? "Project brief" : "About the project"}
        <textarea
          name="details"
          rows={compact ? 3 : 4}
          required
          defaultValue={values?.details}
          aria-invalid={!!errors?.details}
          aria-describedby={errors?.details ? `${id}-details` : undefined}
          className={field}
        />
        <FieldError id={`${id}-details`} text={errors?.details} />
      </label>

      <input name="company_site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <button
        type="submit"
        disabled={pending}
        className="group cursor-pointer rounded-full disabled:cursor-wait disabled:opacity-60"
      >
        <PillLabel>{pending ? "Sending" : compact ? "Get free proposal" : "Send request"}</PillLabel>
      </button>
      <p role="alert" className="empty:hidden">
        {state.message && (
          <span className="flex items-start gap-2 rounded-2xl bg-blush p-4">
            <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden /> {state.message}
          </span>
        )}
      </p>
    </form>
  );
}

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <span id={id} className="mt-2 flex items-start gap-1.5 text-sm font-normal text-[#a5290f]">
      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden /> {text}
    </span>
  );
}
