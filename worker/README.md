# Newsletter sign-up

A Cloudflare Worker at `newsletter.vikusviewer.org`. It takes the address from
the form in the footer of the website, sends a confirmation email through
[Resend](https://resend.com) and, once the link is confirmed, adds the address
to a segment at Resend. Issues are written and sent as Broadcasts in Resend,
which also adds the unsubscribe link. The Worker stores nothing.

## Deploy

```
cd worker
npx wrangler login
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put RESEND_SEGMENT
npx wrangler secret put SIGNING_SECRET
npx wrangler deploy
```

`RESEND_SEGMENT` is the ID of the segment in Resend, `SIGNING_SECRET` any long
random string (`openssl rand -hex 32`). Sender and site address are in
`wrangler.toml`.

The form on the website appears once `newsletterEndpoint` in
`src/i18n/ui.ts` is set to `https://newsletter.vikusviewer.org/subscribe`.
