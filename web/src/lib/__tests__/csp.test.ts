/**
 * Unit tests for CSP nonce utilities.
 */

import { describe, it, expect } from "vitest";
import { generateNonce, buildCsp } from "../security/cspNonce";

describe("generateNonce", () => {
  it("returns a non-empty string", () => {
    const nonce = generateNonce();
    expect(typeof nonce).toBe("string");
    expect(nonce.length).toBeGreaterThan(0);
  });

  it("returns a base64 string (no invalid chars)", () => {
    const nonce = generateNonce();
    expect(nonce).toMatch(/^[A-Za-z0-9+/]+=*$/);
  });

  it("generates unique nonces", () => {
    const a = generateNonce();
    const b = generateNonce();
    expect(a).not.toBe(b);
  });
});

describe("buildCsp", () => {
  it("includes the nonce in script-src", () => {
    const nonce = "abc123";
    const csp = buildCsp(nonce, false);
    expect(csp).toContain(`'nonce-${nonce}'`);
  });

  it("includes frame-ancestors none", () => {
    const csp = buildCsp("x", false);
    expect(csp).toContain("frame-ancestors 'none'");
  });

  it("includes unsafe-eval in dev mode only", () => {
    const devCsp = buildCsp("x", true);
    const prodCsp = buildCsp("x", false);
    expect(devCsp).toContain("'unsafe-eval'");
    expect(prodCsp).not.toContain("'unsafe-eval'");
  });

  it("includes Sanity CDN in connect-src", () => {
    const csp = buildCsp("x", false);
    expect(csp).toContain("cdn.sanity.io");
  });
});
