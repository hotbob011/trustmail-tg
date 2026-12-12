/**
 * Cloudflare Worker Async Relay for Telegram Webhook -> Google Apps Script Web App
 *
 * Why this Worker is needed:
 * 1. GAS Web Apps always reply with HTTP 302 Found pointing to script.googleusercontent.com.
 * 2. Telegram's Webhook dispatcher refuses to follow 3xx redirects and retries failed updates.
 * 3. This Worker responds 200 OK to Telegram in ~10ms and forwards the POST asynchronously
 *    with `redirect: 'follow'` so the GAS 302 redirect completes cleanly in the background.
 */
export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') {
      return new Response('ok', { status: 200 });
    }

    const reqUrl = new URL(request.url);
    const key = reqUrl.searchParams.get('key') || '';
    const gasUrl =
      'https://script.google.com/macros/s/REPLACE_WITH_YOUR_GAS_DEPLOYMENT_ID/exec?key=' +
      encodeURIComponent(key);

    const body = await request.text();

    ctx.waitUntil(
      fetch(gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        redirect: 'follow',
      }).catch(() => {})
    );

    return new Response('ok', { status: 200 });
  },
};
