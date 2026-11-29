import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const { state, update, clear } = vi.hoisted(() => {
  const state: { unlocked?: boolean; version?: string } = {};
  const update = vi.fn(async (data: typeof state) => Object.assign(state, data));
  const clear = vi.fn(async () => { delete state.unlocked; delete state.version; });
  return { state, update, clear };
});
vi.mock("@tanstack/react-start/server", () => ({ useSession: vi.fn(async () => ({ data: state, update, clear })), setResponseHeader: vi.fn() }));
import { hasSmartSession, unlockSmartSession, requireSmartSession, clearSmartSession } from "../lib/smart-session.server";
describe("independent Smart viewing password", () => {
  beforeEach(() => { vi.stubEnv("SITE_PASSWORD", "test-viewer-password"); vi.stubEnv("SITE_SESSION_SECRET", "test-session-key-for-unit-tests-only-long-enough"); delete state.unlocked; delete state.version; });
  afterEach(() => { vi.unstubAllEnvs(); });
  it("denies subscription reads without a viewing session", async () => { await expect(requireSmartSession()).rejects.toThrow("أدخل كلمة المرور"); });
  it("opens viewing with the configured password", async () => { expect(await unlockSmartSession("test-viewer-password")).toEqual({ ok: true }); expect(await hasSmartSession()).toBe(true); });
  it("does not accept a different password", async () => { expect(await unlockSmartSession("wrong-password")).toEqual({ ok: false }); expect(await hasSmartSession()).toBe(false); });
  it("invalidates an old viewing session when the password changes", async () => { await unlockSmartSession("test-viewer-password"); vi.stubEnv("SITE_PASSWORD", "replacement-test-password"); expect(await hasSmartSession()).toBe(false); });
  it("locks viewing after logout", async () => { await unlockSmartSession("test-viewer-password"); await clearSmartSession(); expect(await hasSmartSession()).toBe(false); });
});