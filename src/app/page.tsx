"use client";

import Image from "next/image";
import { CheckCircle2, Download, ShieldCheck, Smartphone } from "lucide-react";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden">
      <BackgroundVideo />

      <Header />

      <main className="relative z-10 flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col items-center justify-center">
        <section className="w-full max-w-lg rounded-[32px] border border-white/25 bg-white/[0.08] p-7 sm:p-10 text-center backdrop-blur-3xl shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_28px_80px_rgba(0,0,0,0.55)]">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center overflow-hidden rounded-[26px] border border-white/25 bg-black shadow-[0_14px_36px_rgba(0,0,0,0.45)]">
            <Image
              src="/images/striver-icon.png"
              alt="Striver App Icon"
              width={96}
              height={96}
              className="h-24 w-24 object-cover"
              priority
            />
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/65 mb-2">
            Android Application
          </p>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Striver
          </h1>

          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-md mx-auto leading-relaxed">
            Download the Striver Android app directly to your phone for fast, standalone access on the go.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3">
            <a
              href="/downloads/Striver.apk"
              download="Striver.apk"
              className="group relative inline-flex w-full sm:w-auto min-w-[240px] items-center justify-center gap-3 rounded-2xl border border-white/40 bg-white px-7 py-4 text-base font-bold text-black shadow-[0_12px_34px_rgba(255,255,255,0.18)] transition-all duration-200 hover:scale-[1.02] hover:bg-white/95 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <Download className="h-5 w-5 text-black transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              <span>Download Striver App</span>
            </a>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-xs text-white/65">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1">
                <Smartphone className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
                Android APK
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                Direct Install
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
                22 MB
              </span>
            </div>
          </div>

          <p className="mt-6 text-[11px] text-white/50">
            Open the downloaded <code className="text-white/75">Striver.apk</code> file on your Android device to install.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
