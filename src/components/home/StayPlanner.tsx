"use client";

import { ArrowRight, CalendarDays, Minus, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState, useSyncExternalStore, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";
import { cn, formatDate, toISODate } from "@/lib/utils";

const noopSubscribe = () => () => {};
const addDays = (iso: string, n: number) => {
  const [y, m, d] = iso.split("-").map(Number);
  return toISODate(new Date(y, m - 1, d + n));
};

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} className="flex flex-col justify-center px-5 py-4 lg:px-6">
      <span id={id} className="text-[0.66rem] font-caps uppercase tracking-[0.2em] text-muted">
        {label}
      </span>
      <div className="mt-1.5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Fewer ${label.toLowerCase()}`}
          className="inline-flex size-9 items-center justify-center rounded-full border border-line text-navy transition-colors hover:border-navy disabled:opacity-35"
        >
          <Minus className="size-3.5" aria-hidden="true" />
        </button>
        <output aria-live="polite" className="min-w-6 text-center font-serif text-2xl text-navy [font-variant-numeric:lining-nums_tabular-nums]">
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`More ${label.toLowerCase()}`}
          className="inline-flex size-9 items-center justify-center rounded-full border border-line text-navy transition-colors hover:border-navy disabled:opacity-35"
        >
          <Plus className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/**
 * "Plan your stay" quick widget. It does not check availability — it carries
 * the guest's dates and party size into the enquiry form so they don't retype them.
 */
export function StayPlanner({ className }: { className?: string }) {
  const router = useRouter();
  const uid = useId();
  const today = useSyncExternalStore(noopSubscribe, () => toISODate(new Date()), () => "");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [rooms, setRooms] = useState(1);

  const nights =
    checkIn && checkOut ? Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86_400_000) : 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({ adults: String(adults), rooms: String(rooms) });
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut && nights > 0) params.set("checkOut", checkOut);
    trackEvent("click_enquire", { context: "stay_planner", nights });
    router.push(`/contact?${params.toString()}#enquiry`);
  };

  const dateCell = "flex flex-col justify-center px-5 py-4 lg:px-6";
  const dateLabel = "text-[0.66rem] font-caps uppercase tracking-[0.2em] text-muted";
  const dateInput =
    "mt-1.5 w-full bg-transparent font-serif text-xl text-navy outline-none [font-variant-numeric:lining-nums] [color-scheme:light] focus-visible:underline focus-visible:decoration-gold";

  return (
    <form
      onSubmit={submit}
      aria-label="Plan your stay"
      className={cn(
        "grid grid-cols-2 divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_60px_-30px_rgb(11_27_51/0.45)] lg:border-ivory/50 lg:bg-surface/90 lg:backdrop-blur-xl lg:grid-cols-[1.2fr_1.2fr_1fr_1fr_auto] lg:divide-x",
        className,
      )}
    >
      <div className={cn(dateCell, "border-b border-line lg:border-b-0")}>
        <label htmlFor={`${uid}-in`} className={dateLabel}>
          <CalendarDays className="mr-1.5 inline size-3.5 -translate-y-px text-gold" aria-hidden="true" />
          Check-in
        </label>
        <input
          id={`${uid}-in`}
          type="date"
          min={today || undefined}
          value={checkIn}
          onChange={(e) => {
            setCheckIn(e.target.value);
            if (e.target.value && (!checkOut || checkOut <= e.target.value)) setCheckOut(addDays(e.target.value, 1));
          }}
          className={dateInput}
        />
      </div>
      <div className={cn(dateCell, "border-b border-l border-line lg:border-b-0 lg:border-l-0")}>
        <label htmlFor={`${uid}-out`} className={dateLabel}>
          <CalendarDays className="mr-1.5 inline size-3.5 -translate-y-px text-gold" aria-hidden="true" />
          Check-out
        </label>
        <input
          id={`${uid}-out`}
          type="date"
          min={checkIn ? addDays(checkIn, 1) : today || undefined}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className={dateInput}
        />
      </div>
      <Stepper label="Guests" value={adults} min={1} max={12} onChange={setAdults} />
      <div className="border-l border-line lg:border-l-0">
        <Stepper label="Rooms" value={rooms} min={1} max={10} onChange={setRooms} />
      </div>
      <button
        type="submit"
        className="btn-sweep group col-span-2 flex min-h-16 items-center justify-center gap-3 bg-gold px-8 text-[0.72rem] font-caps uppercase tracking-[0.2em] text-navy-deep [--sweep:var(--color-gold-soft)] lg:col-span-1"
      >
        <span className="flex flex-col items-start leading-tight">
          <span>Check Availability</span>
          {nights > 0 && (
            <span className="mt-1 text-[0.62rem] font-normal normal-case tracking-normal text-navy-deep/75">
              {nights} night{nights > 1 ? "s" : ""} · {formatDate(checkIn)}
            </span>
          )}
        </span>
        <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" aria-hidden="true" />
      </button>
    </form>
  );
}
