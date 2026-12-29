"use client";

import { useActionState } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { requestQuote, type QuoteState } from "@/app/contact/actions";
import { services } from "@/lib/services";
import { PillLabel } from "./pill-link";

const field =
  "mt-2 block w-full rounded-2xl border border-pine/35 bg-white px-4 py-3 outline-none transition-colors focus:border-pine focus:ring-2 focus:ring-pine";

export function QuoteForm() {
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
    <form action={action} noValidate className="space-y-6 rounded-panel bg-white p-6 sm:p-10">
      <fieldset>
        <legend className="font-medium">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {services.map(({ slug, name, icon: Icon }) => (
            <label
              key={slug}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-pine/35 px-4 py-2 transition-colors hover:bg-mist has-checked:border-pine has-checked:bg-pine has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-marigold"
            >
              <input
                type="checkbox"
                name="services"
                value={name}
                defaultChecked={values?.services.includes(name)}
                className="sr-only"
              />
              <Icon className="size-4" aria-hidden />
              {name}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block font-medium">
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            defaultValue={values?.name}
            aria-invalid={!!errors?.name}
            aria-describedby={errors?.name ? "name-error" : undefined}
            className={field}
          />
          <FieldError id="name-error" text={errors?.name} />
        </label>
        <label className="block font-medium">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={values?.email}
            aria-invalid={!!errors?.email}
            aria-describedby={errors?.email ? "email-error" : undefined}
            className={field}
          />
          <FieldError id="email-error" text={errors?.email} />
        </label>
      </div>

      <label className="block font-medium">
        About the project
        <textarea
          name="details"
          rows={4}
          required
          defaultValue={values?.details}
          aria-invalid={!!errors?.details}
          aria-describedby={errors?.details ? "details-error" : undefined}
          className={field}
        />
        <FieldError id="details-error" text={errors?.details} />
      </label>

      <input name="company_site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <button
        type="submit"
        disabled={pending}
        className="group cursor-pointer rounded-full disabled:cursor-wait disabled:opacity-60"
      >
        <PillLabel>{pending ? "Sending" : "Send request"}</PillLabel>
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
