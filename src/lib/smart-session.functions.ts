import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const getSmartSession = createServerFn({ method: "POST" }).handler(async () => {
  const { hasSmartSession } = await import("./smart-session.server");
  return { unlocked: await hasSmartSession() };
});
export const unlockSmart = createServerFn({ method: "POST" })
  .inputValidator(z.object({ password: z.string().min(1).max(128) }))
  .handler(async ({ data }) => {
    const { unlockSmartSession } = await import("./smart-session.server");
    return unlockSmartSession(data.password);
  });
export const lockSmart = createServerFn({ method: "POST" }).handler(async () => {
  const { clearSmartSession } = await import("./smart-session.server");
  await clearSmartSession();
  return { ok: true };
});