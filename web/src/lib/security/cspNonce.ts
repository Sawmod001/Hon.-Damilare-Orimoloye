/**
 * CSP nonce helpers.
 * Generates a cryptographically random nonce per request for use in
 * Content-Security-Policy headers and inline script/style nonce attributes.
 */

/**
 * Generate a base64-encoded random nonce (16 bytes = 128 bits).
 * Uses the Web Crypto API, available in both Node.js ≥22 and Edge Runtime.
 */
export function generateNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Buffer.from(bytes).toString("base64");
}

/**
 * Build the CSP header value.
 * Nonce is injected so only scripts with that nonce attribute are allowed.
 * Adjust directives as new third-party scripts are added (there should be none
 * at launch except optional cookie-less analytics).
 */
export function buildCsp(nonce: string, isDev: boolean): string {
  const directives: Record<string, string> = {
    "default-src": "'self'",
    "script-src": isDev
      ? `'self' 'nonce-${nonce}' 'unsafe-eval'` // next dev requires eval
      : `'self' 'nonce-${nonce}'`,
    "style-src": `'self' 'nonce-${nonce}'`,
    "img-src": "'self' cdn.sanity.io data: blob:",
    "font-src": "'self'",
    "connect-src": isDev
      ? "'self' cdn.sanity.io wss://ws.sanity.io ws://localhost:*"
      : "'self' cdn.sanity.io",
    "media-src": "'self'",
    "object-src": "'none'",
    "frame-ancestors": "'none'",
    "base-uri": "'self'",
    "form-action": "'self'",
    "upgrade-insecure-requests": "",
    // HSTS is set here and also via next.config.ts headers
    // (middleware can set it on every response)
  };

  return Object.entries(directives)
    .map(([k, v]) => (v ? `${k} ${v}` : k))
    .join("; ");
}
