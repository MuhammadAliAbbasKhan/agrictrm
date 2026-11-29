"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1A1C1E] pt-16 pb-12 text-[14px] text-slate-400 border-t border-white/5 font-sans select-none relative">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-[#FF9500]/20 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid Structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-8 pb-16 border-b border-white/5">
          
          {/* Col 1: Corporate Tagline & Info (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="bg-[#FF9500] text-white px-2.5 py-1 rounded text-[16px] font-black tracking-tighter">
                Agri
              </span>
              <span className="text-white text-[19px] font-black tracking-tight">
                CTRM
              </span>
            </Link>
            <p className="text-[14px] leading-relaxed text-slate-400 max-w-sm">
              AgriCTRM is the first Commodity Trade and Risk Management software solution that really simplifies the daily practices of commodity trade professionals. Designed by traders, for traders.
            </p>
            {/* TODO: add verified social links */}
          </div>

          {/* Col 2: CTRM Capabilities (2.5 Cols) */}
          <div className="lg:col-span-2.5 lg:pl-4 space-y-4">
            <h4 className="text-white text-[12px] uppercase font-bold tracking-widest pb-1">
              CTRM Capabilities
            </h4>
            <div className="flex flex-col gap-3 font-medium">
              <Link href="/solutions" className="hover:text-white transition-colors duration-200">
                Sugar CTRM
              </Link>
              <Link href="/solutions" className="hover:text-white transition-colors duration-200">
                Cocoa CTRM
              </Link>
              <Link href="/solutions" className="hover:text-white transition-colors duration-200">
                Coffee CTRM
              </Link>
              <Link href="/solutions" className="hover:text-white transition-colors duration-200">
                Grains CTRM
              </Link>
              <Link href="/solutions" className="hover:text-white transition-colors duration-200">
                Biofuels CTRM
              </Link>
            </div>
          </div>

          {/* Col 3: Resources (2.5 Cols) */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-white text-[12px] uppercase font-bold tracking-widest pb-1">
              Knowledge Hub
            </h4>
            <div className="flex flex-col gap-3 font-medium">
              <Link href="/knowledge" className="hover:text-white transition-colors duration-200">
                Video Tutorials
              </Link>
              <Link href="/knowledge" className="hover:text-white transition-colors duration-200">
                Whitepapers Library
              </Link>
              <Link href="/services" className="hover:text-white transition-colors duration-200">
                CTRM Implementation
              </Link>
              <Link href="/cases" className="hover:text-white transition-colors duration-200">
                Client Success Stories
              </Link>
              <Link href="/news" className="hover:text-white transition-colors duration-200">
                Latest Market News
              </Link>
            </div>
          </div>

          {/* Col 4: Corporate Headquarters (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-[12px] uppercase font-bold tracking-widest pb-1">
              Contact
            </h4>
            <div className="space-y-3 leading-relaxed text-slate-400">
              <p>Address coming soon</p>
              <div className="pt-2 flex flex-col gap-1.5">
                <span className="flex items-center gap-2">Phone coming soon</span>
                <span className="flex items-center gap-2">Email coming soon</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Policy & Legal Row */}
        <div className="pt-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Copyright text */}
          <div className="text-[13px] text-slate-500 font-medium">
            &copy; 2026 <span className="text-slate-400 font-bold">AgriCTRM</span>. All rights reserved. Designed by traders, for traders.
          </div>

          {/* Legal policy routes */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-medium text-[13px]">
            <Link href="/privacy-policy" className="hover:text-white hover:underline transition-all duration-200">
              Privacy Policy
            </Link>
            <Link href="/vulnerability-disclosure" className="hover:text-white hover:underline transition-all duration-200">
              Vulnerability Disclosure Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-white hover:underline transition-all duration-200">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}