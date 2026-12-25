"use client";

import { useActionState, useState } from "react";
import { Check, Copy } from "lucide-react";

export function ActionForm({ action, children, className }: {
  action: (state: { error?: string; success?: string }, form: FormData) => Promise<{ error?: string; success?: string }>;
  children: React.ReactNode; className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  return <form action={formAction} className={className ?? "stack"} aria-busy={pending}>
    <fieldset disabled={pending} className="stack">{children}</fieldset>
    {state.error && <p className="notice" role="alert">{state.error}</p>}
    {state.success && <p className="notice success" role="status">{state.success}</p>}
  </form>;
}

export function ShareButton({ label = "Copy link" }: { label?: string }) {
  const [state, update] = useState<"idle" | "copied" | "error">("idle");
  return <span className="buttons"><button type="button" className="button secondary" onClick={async () => {
    try { await navigator.clipboard.writeText(window.location.href); update("copied"); } catch { update("error"); }
  }}>{state === "copied" ? <Check size={16}/> : <Copy size={16}/>} {label}</button>
  <span role="status" className="muted">{state === "copied" ? "Link copied" : state === "error" ? "Copy the link from your address bar." : ""}</span></span>;
}

export function ConfirmButton({ label, confirmation }: { label: string; confirmation: string }) {
  return <button className="button secondary" type="submit" onClick={event => {
    if (!window.confirm(confirmation)) event.preventDefault();
  }}>{label}</button>;
}
