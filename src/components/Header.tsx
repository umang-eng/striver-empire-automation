"use client";

import Image from "next/image";
import { Smartphone } from "lucide-react";

export function Header() {
  return (
    <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-2">
      <div className="flex items-center justify-between rounded-2xl border border-white/45 bg-white/80 px-4 py-2.5 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_32px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-black/15 bg-black">
            <Image
              src="/images/striver-icon.png"
              alt="Striver"
              width={40}
              height={40}
              className="h-10 w-10 object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-xl font-extrabold tracking-[0.14em] text-black uppercase leading-tight">
              Striver
            </span>
            <span className="text-xs font-bold text-black/75 hidden sm:block">
              Official Mobile Application
            </span>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/10 px-3.5 py-1.5">
          <Smartphone className="h-4 w-4 text-black" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-bold text-black">Android App</span>
        </div>
      </div>
    </header>
  );
}
