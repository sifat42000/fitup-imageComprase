/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Image as ImageIcon } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center shadow-sm">
            <ImageIcon className="w-4 h-4" />
          </div>
          <div className="flex items-baseline space-x-1.5">
            <span className="font-extrabold text-lg tracking-tight text-black">
              FitUp
            </span>
            <span className="font-medium text-xs tracking-wider text-gray-500 uppercase">
              image setUp
            </span>
          </div>
        </div>

        {/* Brand Secondary Tag */}
        <div className="hidden sm:flex items-center space-x-2">
          <span className="text-xs font-medium text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100">
            Internal Studio Optimize Tool
          </span>
        </div>
      </div>
    </header>
  );
}
