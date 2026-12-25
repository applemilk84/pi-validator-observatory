// Cloudflare Worker: proxies the official Pi history archive and adds the CORS headers browsers need.
// After deploying, set HISTORY_PROXY in index.html to this Worker URL.
const ORIGIN = 'https://history.mainnet.minepi.com';
const ALLOWED = [/^\/.well-known\/stellar-history\.json$/, /^\/scp\/[0-9a-f]{2}\/[0-9a-f]{2}\/[0-9a-f]{2}\/scp-[0-9a-f]{8}\.xdr\.gz$/];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (!ALLOWED.some((re) => re.test(url.pathname))) {
      return new Response('Not allowed', { status: 403 });
    }
    const upstream = await fetch(ORIGIN + url.pathname, {
      headers: { 'User-Agent': 'pi-node-observatory/0.1' },
      cf: { cacheTtl: 60, cacheEverything: true },
    });
    const headers = new Headers(upstream.headers);
    headers.set('Access-Control-Allow-Origin', '*');
    headers.set('Cache-Control', 'public, max-age=60');
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};
