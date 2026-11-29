import { createHash } from "node:crypto";
import { useSession, setResponseHeader } from "@tanstack/react-start/server";
import { passwordMatches } from "./channel-admin.server";

function config() {
  const password = process.env["SITE_SESSION_SECRET"];
  if (!password) throw new Error("تعذّر فتح سمارت");
  return { password, name: "smart-viewer", maxAge: 60 * 60 * 8, cookie: { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/" } };
}
function expectedPassword() {
  const password = process.env["SITE_PASSWORD"];
  if (!password) throw new Error("تعذّر التحقق من كلمة المرور");
  return password;
}
function version() { return createHash("sha256").update(expectedPassword()).digest("hex"); }
async function session() {
  setResponseHeader("Cache-Control", "no-store");
  return useSession<{ unlocked?: boolean; version?: string }>(config());
}
export async function hasSmartSession() {
  const current = await session();
  return current.data.unlocked === true && current.data.version === version();
}
export async function requireSmartSession() {
  if (!await hasSmartSession()) throw new Error("أدخل كلمة المرور لفتح سمارت");
}
export async function unlockSmartSession(password: string) {
  if (!passwordMatches(password, expectedPassword())) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { ok: false };
  }
  await (await session()).update({ unlocked: true, version: version() });
  return { ok: true };
}
export async function clearSmartSession() { await (await session()).clear(); }