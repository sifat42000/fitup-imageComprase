/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Hero() {
  return (
    <div className="text-center py-8 sm:py-12 max-w-2xl mx-auto px-4">
      {/* Brand Small Label */}
      <div className="inline-block mb-3 bg-neutral-900 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
        Optimal Compression
      </div>
      
      {/* Hero Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-neutral-950 mb-4 font-sans leading-none">
        FitUp <span className="font-light italic text-neutral-600">image setUp</span>
      </h1>
      
      {/* Hero Subtitle */}
      <p className="text-sm sm:text-base text-neutral-600 font-normal leading-relaxed max-w-xl mx-auto">
        Convert your product images to JPG and reduce file size to <strong className="font-semibold text-black">80–100KB</strong> instantly. Perfect for supercharging e-commerce load speeds and catalog optimization.
      </p>
    </div>
  );
}
