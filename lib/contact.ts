import { SITE } from "./site";

const FORM_ENDPOINT = "https://api.web3forms.com/submit";
const FORM_TIMEOUT_MS = 25_000;

// Web3Forms puts `message` at the top level or inside `body`, depending on the answer.
type Web3FormsResponse = { success?: boolean; message?: string; body?: { message?: string } };

export type SendResult = { ok: true } | { ok: false; error: string };

/** Posts `fields` to Web3Forms, which emails them to the address that owns SITE.web3formsKey. */
export async function sendContactMessage(
  { _honey, ...fields }: Record<string, string> & { email: string },
  subject: string
): Promise<SendResult> {
  // Only bots fill in the hidden field: drop the message without telling them.
  if (_honey) return { ok: true };

  if (!SITE.web3formsKey) {
    console.error("SITE.web3formsKey is empty, so the contact form can't send.");
    return { ok: false, error: "The contact form isn't available right now." };
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), FORM_TIMEOUT_MS);

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...fields, access_key: SITE.web3formsKey, subject, replyto: fields.email }),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as Web3FormsResponse | null;
    if (response.ok && data?.success === true) return { ok: true };

    console.error("Web3Forms rejected the submission", response.status, data);
    return {
      ok: false,
      error:
        data?.body?.message ||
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
