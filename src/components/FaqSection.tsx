/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HelpCircle, Shield, ArrowUpDown, RefreshCw, Zap } from 'lucide-react';

export default function FaqSection() {
  const faqs = [
    {
      icon: <Shield className="w-5 h-5 text-neutral-800" />,
      question: 'Does this upload my image to a server?',
      answer: 'No. Everything runs securely on the client-side within your browser. Utilizing pure HTML Canvas elements, your file metrics are computed, resized, and rendered directly without any server-side upload or telemetry transfer. Your product catalog matches remain 100% confidential.'
    },
    {
      icon: <ArrowUpDown className="w-5 h-5 text-neutral-800" />,
      question: 'Can I convert PNG and WebP to JPG?',
      answer: 'Absolutely. The software is optimized to decode common raster layouts—including transparent PNG mockups, animated format vectors, and high-performance WebP designs. The system flattens and converts them to high-density JPG with optimal color profiling.'
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-neutral-800" />,
      question: 'Why is my image weight not exactly 80KB?',
      answer: 'E-commerce optimization is a balance of file weight and retail clarity. If an image is incredibly complex, compressing it strictly would cause pixel degradation. Our loop checks and limits safe parameters so image layouts look sharp. Conversely, images that are natively very small are processed at highest fidelity without artificial bloating.'
    },
    {
      icon: <Zap className="w-5 h-5 text-neutral-800" />,
      question: 'Is this crucial for FitUp product images?',
      answer: 'Yes. Fast page load experiences increase client retention, decrease bounce ratios, and improve web vitals scoring. Standardizing all products strictly between 80KB–100KB JPEG guarantees responsive lookbooks, smooth catalog infinite-scroll feeds, and professional image consistency.'
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-16 border-t border-neutral-100 mt-12">
      <div className="text-center max-w-xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-1.5 mb-2 bg-neutral-50 px-3 py-1 rounded-full border border-neutral-100">
          <HelpCircle className="w-3.5 h-3.5 text-neutral-500" />
          <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-600">FAQ Core Details</span>
        </div>
        <h3 className="text-2xl font-black text-neutral-950 tracking-tight leading-none mb-3">
          Knowledge Base & Specifications
        </h3>
        <p className="text-xs text-neutral-500 font-normal">
          Understanding the browser compression mechanics of the branded FitUp image optimizer.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="p-6 bg-white border border-neutral-100 rounded-2xl flex items-start space-x-4 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div className="p-2.5 bg-neutral-50 rounded-xl border border-neutral-100 flex-shrink-0">
              {faq.icon}
            </div>
            <div>
              <h4 className="text-sm font-bold text-neutral-950 mb-1.5 leading-snug">
                {faq.question}
              </h4>
              <p className="text-xs text-neutral-500 font-normal leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
