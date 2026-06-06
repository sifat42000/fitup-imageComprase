/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-neutral-950 text-neutral-400 py-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Foot main content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-neutral-900">
          
          {/* Brand block */}
          <div className="text-center md:text-left">
            <h4 className="text-white text-base font-black tracking-tight leading-none mb-1.5">
              FitUp <span className="font-light italic text-neutral-500 text-sm">image setUp</span>
            </h4>
            <p className="text-xs text-neutral-500 font-normal">
              High-performance browser-side optimization for fashion labels & digital storefronts.
            </p>
          </div>

          {/* Secure privacy badge */}
          <div className="flex items-center space-x-2 bg-neutral-900/60 px-4 py-2 rounded-xl border border-neutral-800">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-300">
              100% Client-Side Encryption Secures Data
            </span>
          </div>

        </div>

        {/* Brand Copyright and Citation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-neutral-500 text-center sm:text-left">
          <p>
            &copy; {currentYear} <strong>FitUp image setUp</strong>. Built for faster and optimized product images.
          </p>
          <div className="flex space-x-6">
            <span className="hover:text-white transition-colors duration-200">Catalog Ready</span>
            <span className="hover:text-white transition-colors duration-200 font-mono text-[10px]">v1.0.0</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
