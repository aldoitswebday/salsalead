// Adds an email to the Brevo list for the free-combo signup.
// Needs BREVO_API_KEY and BREVO_LIST_ID in .env.local (server-only, never sent to the browser).

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);

  if (!apiKey || !Number.isInteger(listId)) {
    console.error("[subscribe] BREVO_API_KEY or BREVO_LIST_ID is missing");
    return Response.json({ ok: false, error: "Signup is not available right now." }, { status: 500 });
  }

  let body: { email?: unknown; company?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "company" field. Pretend it worked.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "content-type": "application/json",
      accept: "application/json",
    },
    // updateEnabled: an existing contact is added to the list instead of failing.
    body: JSON.stringify({ email, listIds: [listId], updateEnabled: true }),
    cache: "no-store",
  });

  // 201 = new contact, 204 = existing contact updated
  if (res.ok) {
    return Response.json({ ok: true });
  }

  const detail = await res.text().catch(() => "");
  console.error(`[subscribe] Brevo responded ${res.status}: ${detail}`);

  if (res.status === 400) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  return Response.json(
    { ok: false, error: "Something went wrong. Please try again in a moment." },
    { status: 502 },
  );
}
