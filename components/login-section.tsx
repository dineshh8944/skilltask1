"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, FileText, Search, Users, BarChart3, Target, X } from "lucide-react";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showThanks, setShowThanks] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowThanks(true);
  }

  return (
    <section id="account" className="bg-[#000c2a] py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2">
          <div className="flex flex-col justify-center p-8 md:p-10">
            <div className="mb-8 text-center">
              <p className="text-3xl font-extrabold leading-tight">
                <span className="text-[#f73e5d]">SKILL</span><br />
                <span className="text-[#00a8e8]">ASSESSMENT</span><br />
                <span className="text-[#e3b92e]">LIBRARY</span>
              </p>
              <p className="mt-3 text-sm text-slate-500">Discover, assess and validate skills with SkillKwiz</p>
            </div>
            <div className="grid grid-cols-3 gap-7 text-[#00a8e8]">
              <Target className="mx-auto h-12 w-12" />
              <BarChart3 className="mx-auto h-12 w-12" />
              <FileText className="mx-auto h-12 w-12 text-[#e3b92e]" />
              <Search className="mx-auto h-12 w-12" />
              <Users className="mx-auto h-12 w-12" />
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#e3b92e]" />
            </div>
            <a href="/downloads/sample-assessment-report.pdf" download className="mt-8 text-center text-sm font-semibold text-[#00418d] underline underline-offset-4">Download a sample assessment report</a>
          </div>

          <div className="flex items-center bg-[#00418d] p-7 text-white sm:p-10">
            <div className="w-full">
              <div className="mb-6 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-bold">{mode === "signin" ? "Sign in to SkillKwiz" : "Create your SkillKwiz account"}</h2>
                <div className="flex rounded-full bg-white/10 p-1 text-xs">
                  <button type="button" onClick={() => setMode("signin")} className={`rounded-full px-3 py-2 ${mode === "signin" ? "bg-white text-[#00418d]" : "text-white"}`}>Sign In</button>
                  <button type="button" onClick={() => setMode("signup")} className={`rounded-full px-3 py-2 ${mode === "signup" ? "bg-white text-[#00418d]" : "text-white"}`}>Sign Up</button>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && <input required name="name" autoComplete="name" placeholder="Full name" className="w-full rounded-md bg-slate-100 p-3 text-slate-900 outline-none focus:ring-2 focus:ring-[#00a8e8]" />}
                <input required type="email" name="email" autoComplete="email" placeholder="Email" className="w-full rounded-md bg-slate-100 p-3 text-slate-900 outline-none focus:ring-2 focus:ring-[#00a8e8]" />
                <input required type="password" name="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={6} placeholder="Password" className="w-full rounded-md bg-slate-100 p-3 text-slate-900 outline-none focus:ring-2 focus:ring-[#00a8e8]" />
                {mode === "signin" && <label className="flex items-center justify-between gap-3 text-sm"><span><input type="checkbox" className="mr-2" />Remember me</span><button type="button" onClick={() => setShowThanks(true)} className="underline">Forgot password?</button></label>}
                <button type="submit" className="w-full rounded-md bg-[#f73e5d] p-3 font-semibold transition hover:bg-[#e52e4d]">{mode === "signin" ? "Sign In" : "Create Account"}</button>
              </form>
              <p className="mt-5 text-center text-sm text-white/80">Demo interface — connect your authentication service to enable real accounts.</p>
            </div>
          </div>
        </div>
      </div>

      {showThanks && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4" role="dialog" aria-modal="true" aria-labelledby="thanks-title">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center text-slate-800 shadow-2xl">
            <button type="button" onClick={() => setShowThanks(false)} aria-label="Close dialog" className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100"><X className="h-5 w-5" /></button>
            <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-emerald-500" />
            <h3 id="thanks-title" className="mb-2 text-2xl font-bold text-[#00418d]">Thank you!</h3>
            <p className="mb-6 text-slate-600">Your demo request has been received. This sample project does not submit data to a server.</p>
            <button type="button" onClick={() => setShowThanks(false)} className="rounded-md bg-[#00418d] px-8 py-3 font-semibold text-white hover:bg-[#00336f]">Continue</button>
          </div>
        </div>
      )}
    </section>
  );
}
