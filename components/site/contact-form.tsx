"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getContent, type Content } from "@/content";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const topics = ["question", "bug", "idea"] as const;

function makeSchema(t: Content["ui"]["form"]) {
  return z.object({
    name: z.string().trim().min(2, t.nameMin).max(80, t.nameMax),
    contact: z
      .string()
      .trim()
      .min(1, t.contactMin)
      .refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^\+?[0-9\s-]{7,16}$/.test(v), t.contactInvalid),
    topic: z.enum(topics),
    message: z.string().trim().min(10, t.messageMin).max(2000, t.messageMax),
    // Honeypot: real people never see or fill it.
    _gotcha: z.string().max(0).optional(),
  });
}

type Values = z.infer<ReturnType<typeof makeSchema>>;
type Status = "idle" | "sent" | "error";

export function ContactForm({ locale }: { locale: Locale }) {
  const { site, ui } = getContent(locale);
  const t = ui.form;
  const schema = useMemo(() => makeSchema(t), [t]);
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", contact: "", topic: "question", message: "", _gotcha: "" },
  });
  const topic = watch("topic");

  async function onSubmit(values: Values) {
    setStatus("idle");
    if (!site.formEndpoint) {
      setErrorText(t.disabled);
      setStatus("error");
      return;
    }
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        // The support inbox reads Arabic: the topic is sent by its Arabic label.
        body: JSON.stringify({
          ...values,
          topic: getContent("ar").ui.form.topics[values.topic],
          language: locale,
          _subject: `تسيير: ${getContent("ar").ui.form.topics[values.topic]}`,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      toast.success(t.sentToast);
      reset();
    } catch {
      setErrorText(t.failed);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-xl border bg-card p-6 md:p-8">
        <CircleCheck className="size-10 text-success" aria-hidden />
        <div>
          <h3 className="text-xl font-bold">{t.sentTitle}</h3>
          <p className="mt-1 text-muted-foreground">{t.sentBody}</p>
        </div>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          {t.another}
        </Button>
      </div>
    );
  }

  const field = (name: keyof Values) => ({
    id: `${uid}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
  });
  const fieldClass = "h-12 bg-background text-base md:text-base";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 rounded-xl border bg-card p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${uid}-name`}>{t.name}</Label>
          <Input {...field("name")} {...register("name")} autoComplete="name" className={fieldClass} />
          <FieldError id={`${uid}-name-error`} message={errors.name?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${uid}-contact`}>{t.contact}</Label>
          <Input
            {...field("contact")}
            {...register("contact")}
            dir="ltr"
            spellCheck={false}
            autoComplete="email"
            placeholder="967700000000"
            className={cn(fieldClass, locale === "ar" && "text-end placeholder:text-end")}
          />
          <FieldError id={`${uid}-contact-error`} message={errors.contact?.message} />
        </div>
      </div>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium">{t.topic}</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((id) => {
            const label = t.topics[id];
            return (
            <label
              key={id}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[0.95rem] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                topic === id ? "border-primary bg-secondary-container text-primary" : "bg-background hover:border-primary/40",
              )}
            >
              <input
                type="radio"
                value={id}
                checked={topic === id}
                onChange={() => setValue("topic", id)}
                name="topic"
                className="sr-only"
              />
              {label}
            </label>
            );
          })}
        </div>
      </fieldset>

      <div className="space-y-2">
        <Label htmlFor={`${uid}-message`}>{t.message}</Label>
        <Textarea
          {...field("message")}
          {...register("message")}
          rows={5}
          className="min-h-32 bg-background text-base md:text-base"
          placeholder={t.messagePlaceholder}
          autoComplete="off"
        />
        <FieldError id={`${uid}-message-error`} message={errors.message?.message} />
      </div>

      <div aria-hidden className="sr-only">
        <label>
          {t.honeypot}
          <input tabIndex={-1} autoComplete="off" {...register("_gotcha")} />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="flex gap-2 rounded-lg border border-error/40 bg-error/10 p-3 text-foreground">
          <TriangleAlert className="mt-1 size-4 shrink-0 text-error" aria-hidden />
          {errorText}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {t.via}
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} className="shrink-0">
          {isSubmitting ? (
            <LoaderCircle className="animate-spin" data-icon="inline-start" aria-hidden />
          ) : (
            <Send className="rtl:-scale-x-100" data-icon="inline-start" aria-hidden />
          )}
          {isSubmitting ? t.sending : t.send}
        </Button>
      </div>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} aria-live="polite" className="text-sm text-error">
      {message}
    </p>
  );
}
