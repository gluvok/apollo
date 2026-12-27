"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon, Loading03Icon } from "@hugeicons/core-free-icons";

const pilotSchema = z.object({
  email: z.email({
    error: "Enter a valid work email such as name@example.com.",
  }),
});

type PilotFormValues = z.infer<typeof pilotSchema>;

export function PilotForm() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PilotFormValues>({
    resolver: zodResolver(pilotSchema),
    mode: "onTouched",
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: PilotFormValues) => {
    // TODO: wire to a real endpoint (CRM / email API). Simulated for preview.
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmittedEmail(values.email.trim());
  };

  if (submittedEmail) {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-[var(--space-lg)]"
      >
        <div className="flex items-center gap-[var(--space-xs)] text-md font-medium text-[var(--color-accent)]">
          <HugeiconsIcon
            icon={CheckmarkCircle02Icon}
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>Demo preview: nothing was sent yet.</span>
        </div>
        <p className="mt-[var(--space-xs)] text-sm text-[var(--color-ink-2)]">
          Connect an endpoint to deliver pilot requests for{" "}
          <span className="measured text-[var(--color-ink)]">{submittedEmail}</span>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedEmail(null);
            reset({ email: "" });
          }}
          className="btn-secondary mt-[var(--space-md)]"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      data-endpoint=""
      noValidate
      className="rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-[var(--space-lg)] sm:p-[var(--space-xl)]"
    >
      <label
        htmlFor="work-email"
        className="block text-sm font-medium text-[var(--color-ink)]"
      >
        Work email
      </label>

      <div className="mt-[var(--space-xs)] flex flex-col gap-[var(--space-xs)] sm:flex-row">
        <input
          id="work-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="name@example.com"
          aria-required="true"
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby="work-email-help"
          disabled={isSubmitting}
          className="console-input flex-1"
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="btn-primary shrink-0"
        >
          {isSubmitting ? (
            <>
              <HugeiconsIcon
                icon={Loading03Icon}
                size={16}
                strokeWidth={1.75}
                className="animate-spin"
                aria-hidden="true"
              />
              <span>Sending…</span>
            </>
          ) : (
            "Book a demo"
          )}
        </button>
      </div>

      <p
        id="work-email-help"
        aria-live="polite"
        className={`mt-[var(--space-xs)] min-h-[1lh] text-sm ${
          errors.email ? "text-[var(--color-error)]" : "text-[var(--color-muted)]"
        }`}
      >
        {errors.email?.message ?? "No spam. One pilot plan and calibration spec."}
      </p>
    </form>
  );
}
