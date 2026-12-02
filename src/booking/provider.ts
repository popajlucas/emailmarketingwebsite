export type BookingDraft = {
  slotId: string;
  timeZone: string;
  name: string;
  email: string;
  website: string;
  revenue: string;
  platform: string;
  platformOther: string;
};

export type BookingResult = { ok: true; reference: string } | { ok: false; message: string };

const completed = new Set<string>();

export function normalizeWebsite(value: string) {
  const trimmed = value.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".") && url.hostname !== "localhost") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export async function submitDemonstration(draft: BookingDraft): Promise<BookingResult> {
  await new Promise((resolve) => setTimeout(resolve, 650));
  if (draft.email.trim().toLowerCase() === "fail@example.com") {
    return {
      ok: false,
      message: "The demonstration could not finish. No appointment was created and nothing was sent.",
    };
  }
  const key = `${draft.slotId}:${draft.email.trim().toLowerCase()}`;
  if (completed.has(key)) {
    return { ok: false, message: "This demonstration was already completed. Reset it to try the flow again." };
  }
  completed.add(key);
  return { ok: true, reference: `demo-${draft.slotId}` };
}

export function resetDemonstration() {
  completed.clear();
}
