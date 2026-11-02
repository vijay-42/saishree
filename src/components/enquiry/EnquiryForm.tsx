"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import { buttonClasses } from "@/components/common/Button";
import { publishedRooms } from "@/data/rooms";
import { links, site } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { enquiryMode, sendEnquiry, whatsappEnquiryLink } from "@/lib/enquiry";
import { cn, toISODate } from "@/lib/utils";
import { enquirySchema, type EnquiryData, type EnquiryInput } from "@/lib/validation";

type Status = "idle" | "submitting" | "sent" | "whatsapp" | "error";

const MIN_FILL_MS = 2500; // Bots submit instantly; people take longer.

const inputClass =
  "block w-full min-h-12 border border-line bg-surface px-4 text-[1rem] text-ink transition-colors placeholder:text-muted/70 hover:border-navy/40 focus:border-navy focus:outline-none focus-visible:outline-2 focus-visible:outline-gold aria-[invalid=true]:border-red-700";

function Field({
  id,
  label,
  error,
  hint,
  optional,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: FieldError;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[0.72rem] font-caps uppercase tracking-[0.18em] text-navy">
        {label}
        {optional && <span className="ml-2 font-normal normal-case tracking-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-muted">
          {hint}
        </p>
      )}
      {error?.message && (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-sm text-red-800">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {error.message}
        </p>
      )}
    </div>
  );
}

// Browser-only values (empty during static prerender, real after hydration).
const noopSubscribe = () => () => {};
const useBrowserValue = (read: () => string) => useSyncExternalStore(noopSubscribe, read, () => "");

const describedBy = (id: string, error?: FieldError, hint?: boolean) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

export function EnquiryForm() {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [status, setStatus] = useState<Status>("idle");
  const [roomCleared, setRoomCleared] = useState(false);
  const [submitted, setSubmitted] = useState<EnquiryData | null>(null);
  const startedAt = useRef<number>(0);
  const resultRef = useRef<HTMLDivElement>(null);
  const today = useBrowserValue(() => toISODate(new Date()));
  // Pre-select a room when arriving from a room card (?room=slug).
  const urlRoom = useBrowserValue(() => new URLSearchParams(window.location.search).get("room") ?? "");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<EnquiryInput, unknown, EnquiryData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { adults: "2", children: "0", rooms: "1", message: "", company: "" },
    mode: "onTouched",
  });

  // Prefill from the homepage "Plan your stay" widget (?checkIn=&checkOut=&adults=&rooms=).
  const urlPlan = useBrowserValue(() => window.location.search);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(urlPlan);
    const isDate = (v: string | null) => (v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : undefined);
    const num = (v: string | null, max: number) => {
      const n = Number(v);
      return Number.isInteger(n) && n >= 1 && n <= max ? String(n) : undefined;
    };
    const plan = {
      checkIn: isDate(q.get("checkIn")),
      checkOut: isDate(q.get("checkOut")),
      adults: num(q.get("adults"), 12),
      rooms: num(q.get("rooms"), 10),
    };
    if (Object.values(plan).some(Boolean)) {
      reset((prev) => ({ ...prev, ...Object.fromEntries(Object.entries(plan).filter(([, v]) => v)) }), { keepDefaultValues: true });
    }
  }, [urlPlan, reset]);

  useEffect(() => {
    if (status !== "idle" && status !== "submitting") resultRef.current?.focus();
  }, [status]);

  const checkIn = useWatch({ control, name: "checkIn" });
  const roomName = roomCleared ? undefined : publishedRooms.find((r) => r.slug === urlRoom)?.name;

  const onSubmit = async (data: EnquiryData) => {
    setSubmitted(data);

    if (enquiryMode === "whatsapp") {
      window.open(whatsappEnquiryLink(data, roomName), "_blank", "noopener,noreferrer");
      trackEvent("click_whatsapp", { context: "enquiry_form" });
      setStatus("whatsapp");
      return;
    }

    setStatus("submitting");
    try {
      await sendEnquiry(data, roomName);
      trackEvent("generate_lead", { method: "enquiry_form", rooms: data.rooms });
      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent" && submitted) {
    return (
      <div ref={resultRef} tabIndex={-1} className="border border-line bg-surface p-8 outline-none md:p-12" role="status">
        <CheckCircle2 className="size-10 text-navy" strokeWidth={1.25} aria-hidden="true" />
        <h3 className="display-md mt-6 text-navy">Thank you, {submitted.name.split(" ")[0]}.</h3>
        <p className="mt-4 max-w-lg leading-7 text-muted">
          Your enquiry has been sent to our team. We will contact you on {submitted.phone} or {submitted.email} to
          confirm availability and tariff. For an urgent request, please call {site.phone.display}.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={buttonClasses("text", "mt-8")}>
          Send another enquiry
        </button>
      </div>
    );
  }

  if (status === "whatsapp" && submitted) {
    return (
      <div ref={resultRef} tabIndex={-1} className="border border-line bg-surface p-8 outline-none md:p-12" role="status">
        <MessageCircle className="size-10 text-navy" strokeWidth={1.25} aria-hidden="true" />
        <h3 className="display-md mt-6 text-navy">Almost done — press Send in WhatsApp.</h3>
        <p className="mt-4 max-w-lg leading-7 text-muted">
          We’ve opened WhatsApp with your enquiry written out. Your enquiry reaches us once you press <strong>Send</strong>{" "}
          there. If WhatsApp didn’t open, use the button below or call us.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappEnquiryLink(submitted, roomName)} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary")}>
            Open WhatsApp
          </a>
          <a href={links.tel} className={buttonClasses("outline")}>
            Call {site.phone.display}
          </a>
        </div>
        <button type="button" onClick={() => setStatus("idle")} className={buttonClasses("text", "mt-6")}>
          Edit enquiry
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    const openedAt = startedAt.current;
    return handleSubmit((data) => {
      // Spam protection: bots typically submit within a second or two of page load.
      if (Date.now() - openedAt < MIN_FILL_MS) {
        setStatus("error");
        return;
      }
      return onSubmit(data);
    })(e);
  };

  return (
    <form onSubmit={handleFormSubmit} noValidate aria-describedby={`${uid}-privacy`} className="border border-line bg-surface p-6 sm:p-8 md:p-12">
      {enquiryMode === "whatsapp" && (
        <p className="mb-8 flex gap-3 border-l-2 border-gold bg-sand px-4 py-3 text-sm leading-6 text-ink/85">
          <MessageCircle className="mt-0.5 size-4 shrink-0 text-navy" aria-hidden="true" />
          Your enquiry will open in WhatsApp, ready to send to our team.
        </p>
      )}

      {status === "error" && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="mb-8 border-l-2 border-red-800 bg-red-50 px-5 py-4 text-sm leading-6 text-red-900 outline-none">
          <p className="font-semibold">Sorry, your enquiry could not be sent.</p>
          <p className="mt-1">
            Please try again in a moment, or reach us directly on{" "}
            <a href={links.tel} className="underline">
              {site.phone.display}
            </a>{" "}
            or{" "}
            <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer" className="underline">
              WhatsApp
            </a>
            .
          </p>
        </div>
      )}

      {roomName && (
        <p className="mb-8 text-sm text-muted">
          Enquiring about: <strong className="font-semibold text-navy">{roomName}</strong>{" "}
          <button type="button" onClick={() => setRoomCleared(true)} className="ml-2 underline decoration-gold underline-offset-4">
            Clear
          </button>
        </p>
      )}

      <fieldset disabled={submitting} className="grid gap-6 sm:grid-cols-2">
        <legend className="sr-only">Your details and stay</legend>

        <Field id={id("name")} label="Full name" error={errors.name} className="sm:col-span-2">
          <input id={id("name")} type="text" autoComplete="name" className={inputClass} aria-invalid={!!errors.name} aria-describedby={describedBy(id("name"), errors.name)} {...register("name")} />
        </Field>

        <Field id={id("phone")} label="Mobile number" error={errors.phone} hint="With country code if outside India">
          <input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" className={inputClass} aria-invalid={!!errors.phone} aria-describedby={describedBy(id("phone"), errors.phone, true)} {...register("phone")} />
        </Field>

        <Field id={id("email")} label="Email" error={errors.email}>
          <input id={id("email")} type="email" autoComplete="email" className={inputClass} aria-invalid={!!errors.email} aria-describedby={describedBy(id("email"), errors.email)} {...register("email")} />
        </Field>

        <Field id={id("checkIn")} label="Check-in date" error={errors.checkIn}>
          <input id={id("checkIn")} type="date" min={today || undefined} className={inputClass} aria-invalid={!!errors.checkIn} aria-describedby={describedBy(id("checkIn"), errors.checkIn)} {...register("checkIn")} />
        </Field>

        <Field id={id("checkOut")} label="Check-out date" error={errors.checkOut}>
          <input id={id("checkOut")} type="date" min={checkIn || today || undefined} className={inputClass} aria-invalid={!!errors.checkOut} aria-describedby={describedBy(id("checkOut"), errors.checkOut)} {...register("checkOut")} />
        </Field>

        <div className="grid grid-cols-3 gap-4 sm:col-span-2">
          <Field id={id("adults")} label="Adults" error={errors.adults}>
            <select id={id("adults")} className={inputClass} aria-invalid={!!errors.adults} aria-describedby={describedBy(id("adults"), errors.adults)} {...register("adults")}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </Field>
          <Field id={id("children")} label="Children" error={errors.children}>
            <select id={id("children")} className={inputClass} {...register("children")}>
              {Array.from({ length: 9 }, (_, i) => i).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </Field>
          <Field id={id("rooms")} label="Rooms" error={errors.rooms}>
            <select id={id("rooms")} className={inputClass} aria-invalid={!!errors.rooms} aria-describedby={describedBy(id("rooms"), errors.rooms)} {...register("rooms")}>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field id={id("message")} label="Additional requirements" optional error={errors.message} className="sm:col-span-2">
          <textarea id={id("message")} rows={4} className={cn(inputClass, "py-3")} placeholder="Arrival time, extra bed, accessibility needs, special occasions…" aria-describedby={describedBy(id("message"), errors.message)} {...register("message")} />
        </Field>

        {/* Honeypot: hidden from people, often filled by spam bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={id("company")}>Company (leave blank)</label>
          <input id={id("company")} type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={id("consent")} className="flex cursor-pointer gap-3 text-sm leading-6 text-ink/85">
            <input id={id("consent")} type="checkbox" className="mt-1 size-5 shrink-0 accent-navy" aria-invalid={!!errors.consent} aria-describedby={describedBy(id("consent"), errors.consent)} {...register("consent")} />
            <span>I agree to {site.name} contacting me about this enquiry by phone, WhatsApp or email.</span>
          </label>
          {errors.consent?.message && (
            <p id={`${id("consent")}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-sm text-red-800">
              <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
              {errors.consent.message}
            </p>
          )}
        </div>
      </fieldset>

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={submitting} className={buttonClasses("primary", "w-full disabled:opacity-70 sm:w-auto")}>
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : enquiryMode === "whatsapp" ? (
            <>
              <MessageCircle className="size-4" aria-hidden="true" /> Send via WhatsApp
            </>
          ) : (
            "Send Enquiry"
          )}
        </button>
        <a href={links.tel} className="inline-flex items-center gap-2 text-sm text-navy hover:underline">
          <Phone className="size-4 text-gold" aria-hidden="true" /> Prefer to talk? {site.phone.display}
        </a>
      </div>
      <p aria-live="polite" className="sr-only">
        {submitting ? "Sending your enquiry" : ""}
      </p>

      <p id={`${uid}-privacy`} className="mt-8 border-t border-line pt-6 text-xs leading-6 text-muted">
        We use your details only to respond to this enquiry and arrange your stay. We do not sell or share them for
        marketing. See our{" "}
        <Link href="/privacy-policy" className="underline decoration-gold underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
