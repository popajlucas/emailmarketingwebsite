import { useId, useMemo, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { slotsOnDisplayDate, civilToday, isBeforeToday, type AppointmentSlot } from "../booking/availability";
import { bookingConfig, type BookingStep } from "../booking/config";
import { isEmail, normalizeWebsite, resetDemonstration, submitDemonstration } from "../booking/provider";
import { formatClock, formatLongDate, timeZoneLabel, zonedTimeToUtc } from "../booking/time";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

type Draft = {
  name: string;
  email: string;
  website: string;
  revenue: string;
  platform: string;
  platformOther: string;
};

const emptyDraft: Draft = {
  name: "",
  email: "",
  website: "",
  revenue: "",
  platform: "",
  platformOther: "",
};

function detectedZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || bookingConfig.hostTimeZone;
  } catch {
    return bookingConfig.hostTimeZone;
  }
}

export function BookingCalendar() {
  const formId = useId();
  const [timeZone, setTimeZone] = useState(detectedZone);
  const [visible, setVisible] = useState(() => {
    const today = civilToday(detectedZone());
    return { year: today.year, month: today.month };
  });
  const [selectedDate, setSelectedDate] = useState<{ year: number; month: number; day: number } | null>(null);
  const [slot, setSlot] = useState<AppointmentSlot | null>(null);
  const [step, setStep] = useState<BookingStep>("date");
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  const zones = useMemo(() => {
    const list: string[] = [...bookingConfig.timeZones];
    if (!list.includes(timeZone)) list.unshift(timeZone);
    return list;
  }, [timeZone]);

  const today = civilToday(timeZone);
  const daysInMonth = new Date(visible.year, visible.month + 1, 0).getDate();
  const lead = (new Date(visible.year, visible.month, 1).getDay() + 6) % 7;
  const cells = [...Array(lead).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)];
  const monthDate = zonedTimeToUtc(visible.year, visible.month, 1, 12, 0, timeZone);
  const monthLabel = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone }).format(monthDate);
  const atFirstMonth = visible.year === today.year && visible.month === today.month;
  const horizon = new Date(Date.now() + bookingConfig.horizonDays * 24 * 60 * 60 * 1000);
  const horizonParts = civilToday(timeZone, horizon);
  const atLastMonth = visible.year > horizonParts.year || (visible.year === horizonParts.year && visible.month >= horizonParts.month);

  function shiftMonth(delta: number) {
    const next = new Date(visible.year, visible.month + delta, 1);
    setVisible({ year: next.getFullYear(), month: next.getMonth() });
  }

  const daySlots = selectedDate ? slotsOnDisplayDate(selectedDate.year, selectedDate.month, selectedDate.day, timeZone) : [];

  function chooseZone(next: string) {
    setTimeZone(next);
    const now = civilToday(next);
    setVisible({ year: now.year, month: now.month });
    setSelectedDate(null);
    setSlot(null);
    setStep("date");
    setError("");
  }

  function chooseDate(day: number) {
    const date = { year: visible.year, month: visible.month, day };
    if (isBeforeToday(date.year, date.month, date.day, timeZone)) return;
    if (slotsOnDisplayDate(date.year, date.month, date.day, timeZone).length === 0) return;
    setSelectedDate(date);
    setSlot(null);
    setError("");
    setStep("time");
  }

  function validate(next = draft) {
    const found: Partial<Record<keyof Draft, string>> = {};
    if (next.name.trim().length < 2) found.name = "Enter your full name.";
    if (!isEmail(next.email)) found.email = "Enter a business email address.";
    if (!normalizeWebsite(next.website)) found.website = "Enter a website address, such as yourstore.com.";
    if (!next.revenue) found.revenue = "Select a monthly revenue range.";
    if (!next.platform) found.platform = "Select an email marketing platform.";
    if (next.platform === "Other" && next.platformOther.trim().length < 2) found.platformOther = "Name the platform you use.";
    setErrors(found);
    return Object.keys(found).length === 0;
  }

  async function confirmBooking() {
    if (!slot || submitting || reference) return;
    setSubmitting(true);
    setError("");
    const result = await submitDemonstration({
      slotId: slot.id,
      timeZone,
      name: draft.name.trim(),
      email: draft.email.trim(),
      website: normalizeWebsite(draft.website) ?? draft.website.trim(),
      revenue: draft.revenue,
      platform: draft.platform,
      platformOther: draft.platformOther.trim(),
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setReference(result.reference);
    setStep("done");
  }

  function reset() {
    resetDemonstration();
    const now = civilToday(timeZone);
    setVisible({ year: now.year, month: now.month });
    setSelectedDate(null);
    setSlot(null);
    setDraft(emptyDraft);
    setErrors({});
    setError("");
    setReference("");
    setSubmitting(false);
    setStep("date");
  }

  function onCalendarKey(event: KeyboardEvent<HTMLDivElement>) {
    const current = event.target;
    if (!(current instanceof HTMLButtonElement) || !current.dataset.day) return;
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button[data-day]:not(:disabled)")];
    const index = buttons.indexOf(current);
    const column = WEEKDAYS.length;
    const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : event.key === "ArrowDown" ? column : event.key === "ArrowUp" ? -column : 0;
    if (!move) return;
    event.preventDefault();
    const next = buttons[index + move] ?? buttons[Math.max(0, Math.min(buttons.length - 1, index + move))];
    next?.focus();
  }

  if (step === "done" && slot) {
    return (
      <div className="book-panel book-done" role="status">
        <span className="book-success" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5 9.2 16.7 19 7" />
          </svg>
        </span>
        <p className="eyebrow">Demonstration</p>
        <h3>No meeting was booked</h3>
        <p>
          This preview did not create an appointment, add anything to a calendar, or send a confirmation email. The
          details below are what a completed booking would show.
        </p>
        <dl className="book-summary">
          <div>
            <dt>Date</dt>
            <dd>{formatLongDate(slot.start, timeZone)}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{formatClock(slot.start, timeZone)}</dd>
          </div>
          <div>
            <dt>Time zone</dt>
            <dd>{timeZoneLabel(timeZone, slot.start)}</dd>
          </div>
          <div>
            <dt>Duration</dt>
            <dd>{bookingConfig.durationMinutes} minutes</dd>
          </div>
          <div>
            <dt>Appointment</dt>
            <dd>{bookingConfig.appointmentType}</dd>
          </div>
          <div>
            <dt>Host</dt>
            <dd>{bookingConfig.hostName}</dd>
          </div>
        </dl>
        <button className="btn" type="button" onClick={reset}>
          Reset demonstration
        </button>
      </div>
    );
  }

  return (
    <div className={step === "date" || step === "time" ? "book-panel is-sticky" : "book-panel"}>
      <p className="book-progress">
        <span className={step === "date" ? "is-current" : undefined}>Date</span>
        <span className={step === "time" ? "is-current" : undefined}>Time</span>
        <span className={step === "details" ? "is-current" : undefined}>Details</span>
        <span className={step === "review" ? "is-current" : undefined}>Review</span>
      </p>

      {step === "date" ? (
        <div>
          <div className="calendar-head">
            <p>{monthLabel}</p>
            <div>
              <button type="button" onClick={() => shiftMonth(-1)} disabled={atFirstMonth}>
                Previous
              </button>
              <button type="button" onClick={() => shiftMonth(1)} disabled={atLastMonth}>
                Next
              </button>
            </div>
          </div>
          <div className="calendar-grid" role="grid" aria-label="Available dates" onKeyDown={onCalendarKey}>
            {WEEKDAYS.map((day) => (
              <span key={day} className="calendar-dow" role="columnheader">
                {day}
              </span>
            ))}
            {cells.map((day, index) => {
              if (!day) return <span key={`empty-${index}`} />;
              const past = isBeforeToday(visible.year, visible.month, day, timeZone);
              const open = !past && slotsOnDisplayDate(visible.year, visible.month, day, timeZone).length > 0;
              const selected = selectedDate?.year === visible.year && selectedDate.month === visible.month && selectedDate.day === day;
              const isToday = today.year === visible.year && today.month === visible.month && today.day === day;
              return (
                <button
                  key={day}
                  type="button"
                  role="gridcell"
                  data-day={day}
                  disabled={!open}
                  aria-pressed={selected}
                  aria-label={formatLongDate(zonedTimeToUtc(visible.year, visible.month, day, 12, 0, timeZone), timeZone)}
                  className={selected ? "is-selected" : isToday ? "is-today" : open ? "is-open" : undefined}
                  onClick={() => chooseDate(day)}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <label className="book-zone">
            Time zone
            <select value={timeZone} onChange={(event) => chooseZone(event.target.value)}>
              {zones.map((zone) => (
                <option key={zone} value={zone}>
                  {timeZoneLabel(zone)}
                </option>
              ))}
            </select>
          </label>
        </div>
      ) : null}

      {step === "time" && selectedDate ? (
        <div>
          <p className="book-selected">{formatLongDate(zonedTimeToUtc(selectedDate.year, selectedDate.month, selectedDate.day, 12, 0, timeZone), timeZone)}</p>
          <p className="book-zone-note">{bookingConfig.durationMinutes}-minute appointments · {timeZoneLabel(timeZone)}</p>
          <div className="times" role="group" aria-label="Available times">
            {daySlots.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={slot?.id === item.id}
                onClick={() => {
                  setSlot(item);
                  setError("");
                  setStep("details");
                }}
              >
                {formatClock(item.start, timeZone)}
              </button>
            ))}
          </div>
          <label className="book-zone">
            Time zone
            <select value={timeZone} onChange={(event) => chooseZone(event.target.value)}>
              {zones.map((zone) => (
                <option key={zone} value={zone}>
                  {timeZoneLabel(zone)}
                </option>
              ))}
            </select>
          </label>
          <button className="book-back" type="button" onClick={() => setStep("date")}>
            Choose another date
          </button>
        </div>
      ) : null}

      {step === "details" && slot ? (
        <form
          className="book-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (validate()) setStep("review");
          }}
        >
          <p className="book-selected">
            {formatLongDate(slot.start, timeZone)} · {formatClock(slot.start, timeZone)}
          </p>
          <p className="book-note">Use fictional information. This preview does not send or store it.</p>
          <Field id={`${formId}-name`} label="Full name" error={errors.name}>
            <input
              id={`${formId}-name`}
              name="name"
              autoComplete="name"
              value={draft.name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${formId}-name-error` : undefined}
              onChange={(event) => setDraft({ ...draft, name: event.target.value })}
            />
          </Field>
          <Field id={`${formId}-email`} label="Business email address" error={errors.email}>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              value={draft.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${formId}-email-error` : undefined}
              onChange={(event) => setDraft({ ...draft, email: event.target.value })}
            />
          </Field>
          <Field id={`${formId}-website`} label="Company website URL" error={errors.website}>
            <input
              id={`${formId}-website`}
              name="website"
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="yourstore.com"
              value={draft.website}
              aria-invalid={Boolean(errors.website)}
              aria-describedby={errors.website ? `${formId}-website-error` : undefined}
              onChange={(event) => setDraft({ ...draft, website: event.target.value })}
            />
          </Field>
          <Field id={`${formId}-revenue`} label="Current monthly revenue" error={errors.revenue}>
            <select
              id={`${formId}-revenue`}
              name="revenue"
              value={draft.revenue}
              aria-invalid={Boolean(errors.revenue)}
              aria-describedby={errors.revenue ? `${formId}-revenue-error` : undefined}
              onChange={(event) => setDraft({ ...draft, revenue: event.target.value })}
            >
              <option value="">Select a range</option>
              {bookingConfig.revenueOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
          <Field id={`${formId}-platform`} label="Current email marketing platform" error={errors.platform}>
            <select
              id={`${formId}-platform`}
              name="platform"
              value={draft.platform}
              aria-invalid={Boolean(errors.platform)}
              aria-describedby={errors.platform ? `${formId}-platform-error` : undefined}
              onChange={(event) => setDraft({ ...draft, platform: event.target.value })}
            >
              <option value="">Select a platform</option>
              {bookingConfig.platformOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
          {draft.platform === "Other" ? (
            <Field id={`${formId}-other`} label="Which platform?" error={errors.platformOther}>
              <input
                id={`${formId}-other`}
                name="platformOther"
                value={draft.platformOther}
                aria-invalid={Boolean(errors.platformOther)}
                aria-describedby={errors.platformOther ? `${formId}-other-error` : undefined}
                onChange={(event) => setDraft({ ...draft, platformOther: event.target.value })}
              />
            </Field>
          ) : null}
          <p className="book-privacy">
            The draft <Link to="/legal/privacy">Privacy Policy</Link> explains what a live booking would collect. This preview does not subscribe you to anything.
          </p>
          <button className="btn" type="submit">
            Review booking
          </button>
          <button className="book-back" type="button" onClick={() => setStep("time")}>
            Choose another time
          </button>
        </form>
      ) : null}

      {step === "review" && slot ? (
        <div>
          <h3 className="book-review-title">Review</h3>
          <dl className="book-summary">
            <div>
              <dt>Date</dt>
              <dd>{formatLongDate(slot.start, timeZone)}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{formatClock(slot.start, timeZone)}</dd>
            </div>
            <div>
              <dt>Time zone</dt>
              <dd>{timeZoneLabel(timeZone, slot.start)}</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>{bookingConfig.durationMinutes} minutes</dd>
            </div>
            <div>
              <dt>Appointment</dt>
              <dd>{bookingConfig.appointmentType}</dd>
            </div>
            <div>
              <dt>Host</dt>
              <dd>{bookingConfig.hostName}</dd>
            </div>
          </dl>
          {error ? (
            <p className="book-error" role="alert">
              {error}
            </p>
          ) : null}
          <button className="btn" type="button" onClick={confirmBooking} disabled={submitting}>
            {submitting ? "Confirming…" : "Confirm demonstration"}
          </button>
          <button className="book-back" type="button" onClick={() => setStep("details")} disabled={submitting}>
            Edit details
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="book-field" htmlFor={id}>
      <span>{label}</span>
      {children}
      {error ? (
        <span className="book-error" id={`${id}-error`}>
          {error}
        </span>
      ) : null}
    </label>
  );
}
