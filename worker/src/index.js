// Newsletter sign-up for vikusviewer.org, as a Cloudflare Worker.
//
//   POST /subscribe   takes an address from the form on the website and sends
//                     an email with a confirmation link (double opt-in)
//   GET  /confirm     shows a page with a button to confirm
//   POST /confirm     adds the address to the newsletter list at Resend
//
// Nothing is stored here. The confirmation link carries the address and an
// expiry date, signed with SIGNING_SECRET. Only confirmed addresses reach
// Resend. Unsubscribing works through the link Resend adds to every issue.

const DAY = 24 * 60 * 60 * 1000;
const LINK_VALID_DAYS = 7;

const texts = {
  en: {
    subject: "Please confirm your subscription to the VIKUS Viewer newsletter",
    mail: (link) =>
      `Hello,\n\nplease confirm that you want to receive the VIKUS Viewer newsletter:\n\n${link}\n\nThe link is valid for ${LINK_VALID_DAYS} days. If you did not ask for this, ignore this email and you will not hear from us again.\n\nVIKUS Viewer\nhttps://vikusviewer.org`,
    sentTitle: "Almost done",
    sentText: "Please confirm with the link in the email we just sent you.",
    confirmTitle: "Confirm your subscription",
    confirmText: (email) => `Subscribe ${email} to the VIKUS Viewer newsletter?`,
    confirmButton: "Confirm",
    doneTitle: "You are subscribed",
    doneText: "Thank you. You can unsubscribe at any time with the link in every issue.",
    expiredTitle: "This link is no longer valid",
    expiredText: "Please sign up again on the website.",
    errorTitle: "That did not work",
    errorText: "Please try again later or write to hello@vikusviewer.org.",
    invalidText: "Please enter a valid email address.",
    back: "Back to vikusviewer.org",
  },
  de: {
    subject: "Bitte bestätigen Sie Ihre Anmeldung zum VIKUS-Viewer-Newsletter",
    mail: (link) =>
      `Guten Tag,\n\nbitte bestätigen Sie, dass Sie den Newsletter des VIKUS Viewer erhalten möchten:\n\n${link}\n\nDer Link ist ${LINK_VALID_DAYS} Tage gültig. Wenn Sie sich nicht angemeldet haben, ignorieren Sie diese E-Mail einfach. Sie erhalten dann keine weitere Nachricht von uns.\n\nVIKUS Viewer\nhttps://vikusviewer.org/de/`,
    sentTitle: "Fast geschafft",
    sentText: "Bitte bestätigen Sie die Anmeldung über den Link in der E-Mail, die wir Ihnen gerade geschickt haben.",
    confirmTitle: "Anmeldung bestätigen",
    confirmText: (email) => `${email} für den Newsletter des VIKUS Viewer anmelden?`,
    confirmButton: "Bestätigen",
    doneTitle: "Sie sind angemeldet",
    doneText: "Vielen Dank. Abmelden können Sie sich jederzeit über den Link in jeder Ausgabe.",
    expiredTitle: "Dieser Link ist nicht mehr gültig",
    expiredText: "Bitte melden Sie sich auf der Website noch einmal an.",
    errorTitle: "Das hat nicht geklappt",
    errorText: "Bitte versuchen Sie es später noch einmal oder schreiben Sie an hello@vikusviewer.org.",
    invalidText: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    back: "Zurück zu vikusviewer.org",
  },
};

const language = (value) => (value === "de" ? "de" : "en");

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// Signed tokens: base64url(payload) + "." + base64url(HMAC-SHA256) ----------

const encoder = new TextEncoder();

function toBase64Url(bytes) {
  let binary = "";
  for (const b of new Uint8Array(bytes)) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(text) {
  const binary = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

function key(secret) {
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

async function sign(data, secret) {
  const payload = toBase64Url(encoder.encode(JSON.stringify(data)));
  const signature = await crypto.subtle.sign("HMAC", await key(secret), encoder.encode(payload));
  return payload + "." + toBase64Url(signature);
}

// Returns the signed data, or null if the token is forged, broken or expired.
async function verify(token, secret) {
  try {
    const [payload, signature] = String(token).split(".");
    if (!payload || !signature) return null;
    const valid = await crypto.subtle.verify("HMAC", await key(secret), fromBase64Url(signature), encoder.encode(payload));
    if (!valid) return null;
    const data = JSON.parse(new TextDecoder().decode(fromBase64Url(payload)));
    if (typeof data.email !== "string" || !(data.exp > Date.now())) return null;
    return data;
  } catch {
    return null;
  }
}

// Resend -----------------------------------------------------------------

function resend(env, path, body) {
  return fetch("https://api.resend.com" + path, {
    method: "POST",
    headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

// Answers ----------------------------------------------------------------

function page(env, lang, title, text, status = 200, extra = "") {
  const t = texts[lang];
  const home = env.SITE + (lang === "de" ? "/de/" : "/");
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escapeHtml(title)} · VIKUS Viewer</title>
<style>
  :root { color-scheme: light dark; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; font: 17px/1.5 Lato, system-ui, sans-serif; background: #fff; color: #131416; }
  main { max-width: 30em; padding: 2rem; text-align: center; }
  h1 { font-size: 1.75rem; line-height: 1.15; margin: 0 0 0.75rem; }
  p { margin: 0 0 1.5rem; }
  a { color: inherit; }
  button { font: inherit; font-weight: 700; padding: 0.5rem 1.25rem; border-radius: 99rem; border: 0; background: #131416; color: #fff; cursor: pointer; }
  form { margin-bottom: 1.5rem; }
  @media (prefers-color-scheme: dark) { body { background: #131416; color: #f2f2f2; } button { background: #f6f1d6; color: #000; } }
</style>
</head>
<body>
<main>
<h1>${escapeHtml(title)}</h1>
<p>${escapeHtml(text)}</p>
${extra}
<p><a href="${home}">${t.back}</a></p>
</main>
</body>
</html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
}

function cors(env) {
  return { "Access-Control-Allow-Origin": env.SITE, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Accept, Content-Type", Vary: "Origin" };
}

// The website sends the form with fetch and asks for JSON; without JavaScript
// the browser sends it directly and gets a page.
function answer(request, env, lang, ok, title, text, status) {
  if ((request.headers.get("Accept") || "").includes("application/json")) {
    return new Response(JSON.stringify({ ok, message: text }), { status, headers: { "Content-Type": "application/json", ...cors(env) } });
  }
  return page(env, lang, title, text, status);
}

// Routes -----------------------------------------------------------------

async function subscribe(request, env) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return answer(request, env, "en", false, texts.en.errorTitle, texts.en.invalidText, 400);
  }
  const lang = language(form.get("lang"));
  const t = texts[lang];
  const email = String(form.get("email") || "").trim().toLowerCase();

  // Bots fill in the hidden field "website". Tell them it worked.
  if (form.get("website")) return answer(request, env, lang, true, t.sentTitle, t.sentText, 200);

  if (email.length > 254 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(email)) {
    return answer(request, env, lang, false, t.errorTitle, t.invalidText, 400);
  }

  const token = await sign({ email, lang, exp: Date.now() + LINK_VALID_DAYS * DAY }, env.SIGNING_SECRET);
  const link = new URL(request.url).origin + "/confirm?token=" + token;
  const sent = await resend(env, "/emails", { from: env.FROM, to: [email], reply_to: env.REPLY_TO, subject: t.subject, text: t.mail(link) });
  if (!sent.ok) {
    console.error("Resend could not send the confirmation", sent.status, await sent.text());
    return answer(request, env, lang, false, t.errorTitle, t.errorText, 502);
  }
  return answer(request, env, lang, true, t.sentTitle, t.sentText, 200);
}

// Opening the link only shows a button, so that mail scanners that follow
// links do not confirm on someone's behalf.
async function confirmPage(request, env) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token");
  const data = await verify(token, env.SIGNING_SECRET);
  if (!data) {
    const lang = language(url.searchParams.get("lang"));
    return page(env, lang, texts[lang].expiredTitle, texts[lang].expiredText, 400);
  }
  const lang = language(data.lang);
  const t = texts[lang];
  const button = `<form method="post" action="/confirm"><input type="hidden" name="token" value="${escapeHtml(token)}"><button type="submit">${t.confirmButton}</button></form>`;
  return page(env, lang, t.confirmTitle, t.confirmText(data.email), 200, button);
}

async function confirm(request, env) {
  const form = await request.formData().catch(() => null);
  const data = form && (await verify(form.get("token"), env.SIGNING_SECRET));
  if (!data) return page(env, "en", texts.en.expiredTitle, texts.en.expiredText, 400);
  const lang = language(data.lang);
  const t = texts[lang];

  const added = await resend(env, "/contacts", {
    email: data.email,
    unsubscribed: false,
    segments: [{ id: env.RESEND_SEGMENT }],
  });
  // 409: the address is on the list already, which is fine.
  if (!added.ok && added.status !== 409) {
    console.error("Resend could not add the contact", added.status, await added.text());
    return page(env, lang, t.errorTitle, t.errorText, 502);
  }
  return page(env, lang, t.doneTitle, t.doneText);
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const method = request.method;
    try {
      if (pathname === "/subscribe" && method === "OPTIONS") return new Response(null, { status: 204, headers: cors(env) });
      if (pathname === "/subscribe" && method === "POST") return await subscribe(request, env);
      if (pathname === "/confirm" && method === "GET") return await confirmPage(request, env);
      if (pathname === "/confirm" && method === "POST") return await confirm(request, env);
      if (pathname === "/") return Response.redirect(env.SITE, 302);
      return new Response("Not found", { status: 404 });
    } catch (error) {
      console.error(error);
      return new Response("Error", { status: 500 });
    }
  },
};
