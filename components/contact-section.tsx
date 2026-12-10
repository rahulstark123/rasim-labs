"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/reveal";
import { BUSINESS_TYPE_LABELS, BUSINESS_TYPE_VALUES, CONTACT_INTRO } from "@/data/content";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { SITE } from "@/lib/site";

type ApiResponse = {
  ok: boolean;
  message?: string;
  error?: string;
};

type Status = { type: "idle" } | { type: "success"; message: string } | { type: "error"; message: string };

const fieldClass = "space-y-2";
const errorClass = "text-sm text-red-600 dark:text-red-400";

export function ContactSection() {
  const [status, setStatus] = useState<Status>({ type: "idle" });

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus({ type: "idle" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.ok) {
        setStatus({ type: "error", message: data.error ?? "Something went wrong. Please try again." });
        return;
      }

      setStatus({ type: "success", message: data.message ?? "Thank you! We will be in touch soon." });
      reset();
    } catch {
      setStatus({
        type: "error",
        message: "We could not send your message. Please check your connection and try again.",
      });
    }
  }

  return (
    <section id="contact" className="bg-muted/50 py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:gap-16">
        <Reveal className="flex flex-col gap-6 lg:col-span-2">
          <span className="w-fit rounded-full bg-accent px-3 py-1 text-[0.8125rem] font-medium text-accent-foreground">
            {CONTACT_INTRO.eyebrow}
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-[-0.01em] text-foreground sm:text-4xl">
            {CONTACT_INTRO.title}
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground">{CONTACT_INTRO.description}</p>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex w-fit items-center gap-2 rounded-md text-sm font-medium text-primary outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <Mail className="size-4" aria-hidden="true" />
            {SITE.email}
          </a>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <Card className="p-6 sm:p-8">
            <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2">
              <div className={fieldClass}>
                <Label htmlFor="contact-name">Full name</Label>
                <Input
                  id="contact-name"
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  {...register("name")}
                />
                {errors.name && (
                  <p id="contact-name-error" className={errorClass}>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className={fieldClass}>
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  {...register("email")}
                />
                {errors.email && (
                  <p id="contact-email-error" className={errorClass}>
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className={fieldClass}>
                <Label htmlFor="contact-phone">Phone</Label>
                <Input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+91 98765 43210"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                  {...register("phone")}
                />
                {errors.phone && (
                  <p id="contact-phone-error" className={errorClass}>
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className={fieldClass}>
                <Label htmlFor="contact-business-type">Business type</Label>
                <Controller
                  name="businessType"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value ?? undefined} onValueChange={field.onChange}>
                      <SelectTrigger
                        id="contact-business-type"
                        onBlur={field.onBlur}
                        aria-invalid={!!errors.businessType}
                        aria-describedby={errors.businessType ? "contact-business-type-error" : undefined}
                      >
                        <SelectValue placeholder="Select your business type" />
                      </SelectTrigger>
                      <SelectContent>
                        {BUSINESS_TYPE_VALUES.map((value) => (
                          <SelectItem key={value} value={value}>
                            {BUSINESS_TYPE_LABELS[value]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.businessType && (
                  <p id="contact-business-type-error" className={errorClass}>
                    {errors.businessType.message}
                  </p>
                )}
              </div>

              <div className={`${fieldClass} sm:col-span-2`}>
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell us briefly about your work and what you need help with."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  {...register("message")}
                />
                {errors.message && (
                  <p id="contact-message-error" className={errorClass}>
                    {errors.message.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" size="lg" disabled={isSubmitting} className="sm:w-auto">
                  {isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
                  {isSubmitting ? "Sending..." : "Send message"}
                </Button>

                {status.type === "success" && (
                  <p role="status" className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                    {status.message}
                  </p>
                )}
                {status.type === "error" && (
                  <p role="alert" className="flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400">
                    <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
