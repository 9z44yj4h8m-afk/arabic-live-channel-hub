import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { KeyRound, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { unlockSmart } from "@/lib/smart-session.functions";

export const Route = createFileRoute("/unlock")({ staticData: { sitemap: false },
  head: () => ({ meta: [{ title: "دخول سمارت — ALMOGHANI IPTV" }, { name: "description", content: "دخول محمي لمشاهدة اشتراك سمارت في المغني." }, { property: "og:title", content: "دخول سمارت — ALMOGHANI IPTV" }, { property: "og:description", content: "دخول محمي لمشاهدة اشتراك سمارت في المغني." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: UnlockPage,
});
function UnlockPage() {
  const unlock = useServerFn(unlockSmart); const router = useRouter();
  const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = event.currentTarget;
    try {
      const result = await unlock({ data: { password: String(new FormData(form).get("password")) } });
      form.reset();
      if (!result.ok) { setError("كلمة المرور غير صحيحة"); return; }
      await router.navigate({ to: "/subscription" });
    } catch { setError("تعذّر الدخول؛ حاول مجددًا"); }
    finally { setBusy(false); }
  }
  return <main className="grid min-h-dvh place-items-center bg-background px-4"><form onSubmit={submit} className="grid w-full max-w-sm gap-5"><img src="/icon-192.png" alt="ALMOGHANI LIVE" className="mx-auto size-20" /><h1 className="text-center text-2xl font-bold">دخول سمارت</h1><label className="grid gap-2">كلمة المرور<input name="password" type="password" required autoComplete="current-password" className="h-12 min-w-0 rounded-md border border-input bg-surface px-3" /></label><Button type="submit" disabled={busy}>{busy ? <LoaderCircle className="animate-spin" /> : <KeyRound />}دخول</Button>{error && <p role="alert" className="text-center text-live">{error}</p>}<Button asChild variant="outline"><Link to="/">الرئيسية</Link></Button></form></main>;
}