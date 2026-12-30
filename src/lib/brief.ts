/**
 * Carries the project brief typed on the home page over to the contact form.
 * Session storage keeps the text out of the URL and server logs.
 */
const KEY = "emberhive:brief";

export type Brief = { message: string; service: string | null };

export function saveBrief(brief: Brief) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(brief));
  } catch {
    // storage blocked: the contact form simply starts empty
  }
}

export function takeBrief(): Brief | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    return JSON.parse(raw) as Brief;
  } catch {
    return null;
  }
}
