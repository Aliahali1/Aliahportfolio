"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [msg, setMsg] = useState("نسخ البريد");
  return (
    <button type="button" className="btn-ghost" aria-live="polite" onClick={async () => {
      try { await navigator.clipboard.writeText(email); setMsg("تم النسخ ✓"); } catch { setMsg("تعذّر النسخ — انسخه يدويًا"); }
      setTimeout(() => setMsg("نسخ البريد"), 2500);
    }}>{msg}</button>
  );
}
