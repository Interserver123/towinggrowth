// Cloudflare Pages Function: POST /api/contact
// Works with plain HTML POST (303 redirect to /contact/#sent) and with fetch (Accept: application/json).
// Env: TURNSTILE_SECRET (required in production), RESEND_API_KEY, CONTACT_TO (falls back to AUDIT_TO).

interface Env { TURNSTILE_SECRET?: string; RESEND_API_KEY?: string; CONTACT_TO?: string; AUDIT_TO?: string }
type Ctx = { request: Request; env: Env };

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const clip = (v: FormDataEntryValue | null, n = 200) => String(v ?? '').trim().slice(0, n);

const page = (status: number, msg: string) => new Response(
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Message | TowingGrowth</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0A1C06;color:#FFFBEA;font:17px/1.6 system-ui,sans-serif;padding:24px">
<main style="max-width:520px"><h1 style="font-size:28px;line-height:1.2">${msg}</h1>
<p><a style="color:#E5CD82" href="/contact/#contact-form">Back to the contact form</a> or email <a style="color:#E5CD82" href="mailto:hello@towinggrowth.com">hello@towinggrowth.com</a>.</p></main>`,
  { status, headers: { 'content-type': 'text/html; charset=utf-8' } },
);

async function verifyTurnstile(secret: string, token: string, ip: string | null) {
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  return ((await r.json()) as { success?: boolean }).success === true;
}

export const onRequestPost = async ({ request, env }: Ctx) => {
  const json = (request.headers.get('accept') || '').includes('application/json');
  const fail = (status: number, error: string, msg: string) =>
    json ? Response.json({ ok: false, error }, { status }) : page(status, msg);

  let f: FormData;
  try { f = await request.formData(); } catch { return fail(400, 'bad_request', 'Something went wrong with that request.'); }

  const msg = {
    name: clip(f.get('name'), 120),
    email: clip(f.get('email')),
    company: clip(f.get('company')),
    city: clip(f.get('city'), 120),
    message: clip(f.get('message'), 4000),
  };
  if (msg.name.length < 1 || !EMAIL.test(msg.email) || msg.message.length < 2) {
    return fail(422, 'invalid', 'Please add your name, a valid email and a message.');
  }

  // Turnstile is skipped only when no secret is set (local dev). Set TURNSTILE_SECRET in production.
  if (env.TURNSTILE_SECRET) {
    const token = clip(f.get('cf-turnstile-response'), 2048);
    if (!token || !(await verifyTurnstile(env.TURNSTILE_SECRET, token, request.headers.get('CF-Connecting-IP')))) {
      return fail(403, 'turnstile', 'We could not confirm you are human. Please try again with JavaScript on.');
    }
  }

  // TODO: send message by email (env.RESEND_API_KEY, to env.CONTACT_TO ?? env.AUDIT_TO ?? 'hello@towinggrowth.com').
  // Provider not chosen yet: confirm with owner before wiring.

  return json ? Response.json({ ok: true }) : Response.redirect(new URL('/contact/#sent', request.url).href, 303);
};
