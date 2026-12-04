import type { ContactData, ContactProblem } from "../../../shared/contact";

export type SubmitResult = { ok: true } | { ok: false; problem?: ContactProblem };

// Note: `npm run dev` does not serve /api. Try the form on a Vercel preview.
export const submitContact = async (data: ContactData & { website_url_hp: string }): Promise<SubmitResult> => {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(15_000),
  });
  const body = await response.json().catch(() => null);

  if (response.ok && body?.ok === true) return { ok: true };
  if (response.status === 400 && body?.field) {
    return { ok: false, problem: { field: body.field, message: body.message } };
  }
  return { ok: false };
};
