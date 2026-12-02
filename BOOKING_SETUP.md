# Booking setup

The booking section is a demonstration. It does not create appointments, send email, or store what a visitor types.

## 1. How the demonstration works

The visitor picks a date, a 15-minute time, a time zone, then a short qualification form. A review screen shows the date, time, zone, duration, appointment type, and host. Confirming runs the mock provider and replaces the panel with a confirmation that says no meeting was created and no email was sent. Reset demonstration clears that state so the flow can be tried again.

Entering `fail@example.com` returns the error state and still creates nothing. Use fictional details.

## 2. Mock availability

`src/booking/availability.ts` builds the slots. Weekdays and clock times come from `src/booking/config.ts`. Slots are created in the host time zone, then shown in the visitor’s selected time zone. Past times and dates beyond the horizon are unavailable. Weekends are unavailable.

## 3. Booking configuration

`src/booking/config.ts` holds the host name, host time zone, duration, horizon, slot times, weekday numbers, appointment type, avatar path, revenue ranges, platform list, and the production confirmation sentences.

## 4. Host name

Change `hostName`. The visible copy that says Angelo is supplied page copy in `src/pages/Home.tsx`. Change that only when the wording is approved.

## 5. Profile avatar

The current file is `public/brand/angelo.svg`. Replace that file, or point `avatar` at a new path. Do not generate a photograph of a person.

## 6. Appointment duration

`durationMinutes` is 15. The slot list is separate. If the duration changes, change the slots so they do not overlap.

## 7. Genuine availability

Replace the body of `slotsOnDisplayDate` with the provider’s open times, or keep the function and feed it from the provider. Keep returning `{ id, start }` where `start` is a real `Date`. The calendar, time buttons, and review screen read that shape.

## 8. Connect a scheduling provider

`src/booking/provider.ts` exports `submitDemonstration`. Replace that function with a server call. The browser must not receive an API key. A future server route should:

- read Angelo’s calendar
- refuse overlapping times
- create the event
- create the meeting link
- send the confirmation
- return a reschedule link and a cancel link

`bookingConfig.provider` is `"mock"`. Change it when a provider is chosen. Calendly and Cal.com are both possible. Neither is connected.

The production sentences in `productionConfirmation` are the wording for a successful live booking. Show them only after the provider has created the appointment and the confirmation email is configured.

## 9. Confirmation email and invitations

Not configured. The demonstration never sends mail. When a provider is connected, the confirmation screen can then show the meeting link, add-to-calendar, reschedule, and cancel actions that the provider returns. Do not invent those links before then.

## 10. Before public bookings

- Provider creates a real event on a test booking.
- The confirmation email arrives.
- The calendar invitation arrives.
- Time zones, including a daylight-saving date, match the host calendar.
- Overlapping bookings are refused.
- Cancel and reschedule links work.
- The form is not stored in the browser beyond the visit, and it is not sent anywhere except the scheduling provider.
- `productionConfirmation` replaces the demonstration message.
- `PLACEHOLDERS.md` no longer lists the booking system as a demonstration.
