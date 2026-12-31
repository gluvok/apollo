"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HugeiconsIcon } from "@hugeicons/react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { demoSchema, type DemoFormValues } from "@/lib/demo-schema";
import { ICON_MAP } from "./icon-map";

const subscribeNever = () => () => {};

export function PilotForm() {
  // Submitting before hydration would be a native GET that puts the answers in the URL.
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<DemoFormValues>({
    resolver: zodResolver(demoSchema),
    mode: "onTouched",
    defaultValues: { email: "", phone: "", query: "" },
  });

  useEffect(() => {
    if (submittedEmail) confirmationRef.current?.focus();
  }, [submittedEmail]);

  const onSubmit = async (values: DemoFormValues) => {
    setServerError(null);

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: values.email.trim(),
          phone: values.phone?.trim() ?? "",
          query: values.query.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      } | null;

      if (!response.ok) {
        if (data?.fieldErrors) {
          let shouldFocus = true;
          for (const field of ["email", "phone", "query"] as const) {
            const message = data.fieldErrors[field];
            if (!message) continue;
            setError(field, { type: "server", message }, { shouldFocus });
            shouldFocus = false;
          }
        }
        setServerError(
          data?.error ?? "We could not submit your request. Please try again in a moment.",
        );
        return;
      }

      setSubmittedEmail(values.email.trim());
    } catch {
      setServerError(
        "Could not reach the server. Check your internet connection and try again.",
      );
    }
  };

  if (submittedEmail) {
    return (
      <Card className="border border-[var(--color-ok)]/50 p-[var(--space-lg)] ring-0 sm:p-[var(--space-xl)]">
        <CardContent ref={confirmationRef} tabIndex={-1} className="p-0 outline-none" role="status">
          <div className="flex items-center gap-[var(--space-xs)] text-md font-medium text-[var(--color-ok)]">
            <HugeiconsIcon
              icon={ICON_MAP.confirmed}
              size={22}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Demo request received.</span>
          </div>
          <p className="mt-[var(--space-xs)] text-sm text-[var(--color-ink-2)]">
            We received your query for{" "}
            <span className="measured text-[var(--color-ink)]">{submittedEmail}</span> and will
            reply within 24 hours.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              flushSync(() => {
                setSubmittedEmail(null);
                setServerError(null);
                reset({ email: "", phone: "", query: "" });
              });
              setFocus("email");
            }}
            className="mt-[var(--space-md)] min-h-12 bg-[var(--color-paper-2)] px-6 text-base"
          >
            <HugeiconsIcon
              icon={ICON_MAP.bookDemo}
              size={16}
              strokeWidth={1.75}
              data-icon="inline-start"
              aria-hidden="true"
            />
            Send another query
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-[var(--color-rule)] p-[var(--space-lg)] ring-0 sm:p-[var(--space-xl)]">
      <CardContent className="p-0">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <FieldGroup>
          <div className="grid grid-cols-1 gap-[var(--space-md)] sm:grid-cols-2">
            <Field
              data-invalid={Boolean(errors.email) || undefined}
              data-disabled={isSubmitting || undefined}
            >
              <FieldLabel htmlFor="demo-email" className="text-[var(--color-ink)]">
                <HugeiconsIcon
                  icon={ICON_MAP.email}
                  size={16}
                  strokeWidth={1.75}
                  className="text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>Email</span>
              </FieldLabel>
              <Input
                id="demo-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                placeholder="you@example.com"
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby="demo-email-help"
                readOnly={isSubmitting}
                className="min-h-12 bg-[var(--color-paper-2)] px-4 text-base md:text-base"
                {...register("email")}
              />
              <div className="min-h-[1lh]">
                {errors.email ? (
                  <FieldError id="demo-email-help" errors={[errors.email]} className="text-xs" />
                ) : (
                  <FieldDescription id="demo-email-help" className="text-xs">
                    Required so we can send your pilot plan.
                  </FieldDescription>
                )}
              </div>
            </Field>

            <Field
              data-invalid={Boolean(errors.phone) || undefined}
              data-disabled={isSubmitting || undefined}
            >
              <FieldLabel htmlFor="demo-phone" className="text-[var(--color-ink)]">
                <HugeiconsIcon
                  icon={ICON_MAP.phone}
                  size={16}
                  strokeWidth={1.75}
                  className="text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>Phone number</span>
                <span className="font-normal text-[var(--color-muted)]">(optional)</span>
              </FieldLabel>
              <Input
                id="demo-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby="demo-phone-help"
                readOnly={isSubmitting}
                className="min-h-12 bg-[var(--color-paper-2)] px-4 text-base md:text-base"
                {...register("phone")}
              />
              <div className="min-h-[1lh]">
                {errors.phone ? (
                  <FieldError id="demo-phone-help" errors={[errors.phone]} className="text-xs" />
                ) : (
                  <FieldDescription id="demo-phone-help" className="text-xs">
                    Leave blank if you prefer email.
                  </FieldDescription>
                )}
              </div>
            </Field>
          </div>

          <Field
            data-invalid={Boolean(errors.query) || undefined}
            data-disabled={isSubmitting || undefined}
          >
            <FieldLabel htmlFor="demo-query" className="text-[var(--color-ink)]">
              <HugeiconsIcon
                icon={ICON_MAP.query}
                size={16}
                strokeWidth={1.75}
                className="text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <span>Query</span>
            </FieldLabel>
            <Textarea
              id="demo-query"
              rows={4}
              placeholder="Number of weighbridges, existing IP cameras, offline or LAN setup, or questions."
              aria-required="true"
              aria-invalid={Boolean(errors.query)}
              aria-describedby="demo-query-help"
              readOnly={isSubmitting}
              className="min-h-28 resize-none bg-[var(--color-paper-2)] px-4 py-3 text-base md:text-base"
              {...register("query")}
            />
            <div className="min-h-[1lh]">
              {errors.query ? (
                <FieldError id="demo-query-help" errors={[errors.query]} className="text-xs" />
              ) : (
                <FieldDescription id="demo-query-help" className="text-xs">
                  Required. Share your bridge count or hardware details.
                </FieldDescription>
              )}
            </div>
          </Field>

          {serverError ? (
            <Alert
              variant="destructive"
              className="border-[var(--color-error)]/40 bg-[var(--color-bad-soft)] px-4 py-3"
            >
              <HugeiconsIcon
                icon={ICON_MAP.error}
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <AlertDescription>{serverError}</AlertDescription>
            </Alert>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-[var(--space-md)]">
            <Button
              type="submit"
              disabled={!hydrated || isSubmitting}
              focusableWhenDisabled={hydrated}
              aria-busy={isSubmitting}
              className="min-h-12 shrink-0 px-6 text-base data-disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Spinner data-icon="inline-start" />
                  Sending…
                </>
              ) : (
                <>
                  <HugeiconsIcon
                    icon={ICON_MAP.bookDemo}
                    size={16}
                    strokeWidth={1.75}
                    data-icon="inline-start"
                    aria-hidden="true"
                  />
                  Book a demo
                </>
              )}
            </Button>

            <p className="text-xs text-[var(--color-muted)]">
              No spam. Sent directly to the Mesto Automations team.
            </p>
          </div>
        </FieldGroup>
      </form>
      </CardContent>
    </Card>
  );
}
