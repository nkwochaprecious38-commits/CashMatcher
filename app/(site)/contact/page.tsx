"use client";
import { useState } from "react";
export default function Contact() {
  const [s, setS] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setS("sending");
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
    setS(r.ok ? "ok" : "err");
  }
  return (<section className="container-x max-w-xl py-16"><h1 className="h-section">Contact us</h1><p className="mt-2 text-slate-600">Questions about plans, imports or support? Send a note.</p>
    <form onSubmit={submit} className="card mt-8 space-y-4"><input required name="name" placeholder="Name" className="input" /><input required type="email" name="email" placeholder="Work email" className="input" /><input name="company" placeholder="Company" className="input" /><textarea required name="message" rows={5} placeholder="How can we help?" className="input" />
      <button disabled={s === "sending"} className="btn-primary w-full">{s === "sending" ? "Sending…" : "Send message"}</button>
      {s === "ok" && <p className="text-sm text-teal-600">Thanks, we received your message.</p>}{s === "err" && <p className="text-sm text-red-600">Could not send. Please try again.</p>}</form></section>);
}
