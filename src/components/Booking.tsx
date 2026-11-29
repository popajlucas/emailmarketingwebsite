import { useMemo, useState } from "react";

const TIMES = ["09:00", "09:30", "10:30", "11:30", "13:00", "14:30", "16:00"];
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function BookingCalendar() {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [visible, setVisible] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const year = visible.getFullYear();
  const month = visible.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const lead = (new Date(year, month, 1).getDay() + 6) % 7;
  const cells = [...Array(lead).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)];
  const atCurrentMonth = year === today.getFullYear() && month === today.getMonth();
  const monthLabel = visible.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  function pick(day: number) {
    const next = new Date(year, month, day);
    if (next < today) return;
    setSelected(next);
    setConfirmed(false);
  }

  return (
    <div className="calendar">
      <div className="calendar-head">
        <p>{monthLabel}</p>
        <div>
          <button type="button" onClick={() => setVisible(new Date(year, month - 1, 1))} disabled={atCurrentMonth}>
            Previous
          </button>
          <button type="button" onClick={() => setVisible(new Date(year, month + 1, 1))}>
            Next
          </button>
        </div>
      </div>
      <div className="calendar-grid" role="grid" aria-label="Demonstration dates">
        {WEEKDAYS.map((day) => (
          <span key={day} className="calendar-dow" role="columnheader">
            {day}
          </span>
        ))}
        {cells.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} />;
          const date = new Date(year, month, day);
          const past = date < today;
          const isSelected = selected ? sameDay(date, selected) : false;
          return (
            <button
              key={day}
              type="button"
              role="gridcell"
              disabled={past}
              aria-pressed={isSelected}
              aria-label={date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
              className={isSelected ? "is-selected" : today && sameDay(date, today) ? "is-today" : undefined}
              onClick={() => pick(day)}
            >
              {day}
            </button>
          );
        })}
      </div>
      <fieldset className="times" disabled={!selected}>
        <legend>Demonstration times</legend>
        <div>
          {TIMES.map((slot) => (
            <button
              key={slot}
              type="button"
              aria-pressed={time === slot}
              onClick={() => {
                setTime(slot);
                setConfirmed(false);
              }}
            >
              {slot}
            </button>
          ))}
        </div>
      </fieldset>
      <button
        className="btn"
        type="button"
        disabled={!selected || !time}
        onClick={() => setConfirmed(true)}
      >
        Hold this slot
      </button>
      {confirmed && selected && time ? (
        <div className="calendar-note" role="status">
          <p>Demonstration only. Nothing was scheduled.</p>
          <p>
            {selected.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} at {time} is a
            preview of the layout.
          </p>
        </div>
      ) : null}
    </div>
  );
}
