import { SITE } from "./site";

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${SITE.email}`;
const FORM_TIMEOUT_MS = 25_000;

type FormSubmitResponse = { success?: string | boolean; message?: string };

export type SendResult = { ok: true } | { ok: false; error: string };

/** Posts `fields` to FormSubmit, which forwards them to SITE.email. */
export async function sendContactMessage(
  fields: Record<string, string> & { email: string },
  subject: string
): Promise<SendResult> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), FORM_TIMEOUT_MS);

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...fields, _replyto: fields.email, _subject: subject, _template: "table" }),
      signal: controller.signal,
    });

    // FormSubmit answers HTTP 200 even when it did NOT deliver (e.g. the form
    // still needs activation), so trust its `success` flag, not just the status.
    const data = (await response.json().catch(() => null)) as FormSubmitResponse | null;
    if (response.ok && data !== null && String(data.success) === "true") return { ok: true };

    console.error("FormSubmit rejected the submission", response.status, data);
    return {
      ok: false,
      error:
        data?.message ||
        `The mail service is unavailable right now (error ${response.status}). Please try again in a minute.`,
    };
  } catch (error) {
    console.error(error);
    return {
      ok: false,
      error:
        error instanceof DOMException && error.name === "AbortError"
          ? "The mail service is taking too long to respond. Please try again in a minute."
          : "Couldn't reach the mail service. Check your connection and try again.",
    };
  } finally {
    window.clearTimeout(timer);
  }
}
