/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImageFile, CompressedResult } from '../types';
import { motion } from 'motion/react';
import { 
  Download, 
  RotateCcw, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Image as ImageIcon,
  ExternalLink,
  ChevronRight,
  Gauge
} from 'lucide-react';

interface ResultSectionProps {
  original: ImageFile;
  compressed: CompressedResult | null;
  progressMsg: string;
  onDownload: () => void;
  onReset: () => void;
}

// Utility to format byte size into user friendly KB / MB
function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export default function ResultSection({
  original,
  compressed,
  progressMsg,
  onDownload,
  onReset
}: ResultSectionProps) {
  
  // Handlers for active stats computations
  const compressionRatio = compressed
    ? ((original.size - compressed.size) / original.size) * 100
    : 0;
  
  const isOptimalRange = compressed 
    ? (compressed.size >= 80 * 1024 && compressed.size <= 100 * 1024) 
    : false;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-4">
      {/* 1. PROGRESS / LOADING STAGE */}
      {!compressed ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-neutral-100 shadow-sm max-w-xl mx-auto">
          {/* Animated Spinner Ring */}
          <div className="relative mb-6">
            <div className="w-16 h-16 rounded-full border-4 border-neutral-100 border-t-neutral-900 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-neutral-800">
              ⚡
            </div>
          </div>
          
          <p className="text-sm font-semibold text-neutral-950 mb-2">
            Perfecting Your Asset Dimensions
          </p>
          <p className="text-xs text-neutral-500 max-w-xs text-center leading-relaxed h-10 px-4 animate-pulse">
            {progressMsg || 'Running optimization sweeps...'}
          </p>
        </div>
      ) : (
        /* 2. COMPLETED STAGE */
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          {/* Result Alert Header */}
          <div className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            isOptimalRange 
              ? 'bg-emerald-50/75 border-emerald-100 text-emerald-950' 
              : compressed.warning 
              ? 'bg-amber-50/75 border-amber-100 text-amber-950'
              : 'bg-neutral-50/80 border-neutral-100 text-neutral-900'
          }`}>
            <div className="flex items-start sm:items-center space-x-3">
              {isOptimalRange ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5 sm:mt-0" />
              ) : compressed.warning ? (
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5 sm:mt-0" />
              ) : (
                <Sparkles className="w-5 h-5 text-neutral-800 flex-shrink-0 mt-0.5 sm:mt-0" />
              )}
              <div>
                <h4 className="text-sm font-bold leading-tight">
                  {isOptimalRange 
                    ? 'Target Compression Succeeded (80-100KB)!' 
                    : compressed.warning 
                    ? 'Target Approximation Notice'
                    : 'Image Converted & Preserved'}
                </h4>
                <p className="text-xs text-neutral-600 mt-1">
                  {compressed.warning || compressed.statusMessage}
                </p>
              </div>
            </div>

            {/* Performance Time Badge */}
            <div className="self-start sm:self-center bg-white/70 backdrop-blur-sm shadow-sm border border-neutral-100 px-3 py-1.5 rounded-full text-[10px] font-mono font-semibold text-neutral-600 flex items-center space-x-1.5">
              <Gauge className="w-3 h-3 text-neutral-500" />
              <span>Optimized in {compressed.processingTimeMs}ms</span>
            </div>
          </div>

          {/* Side-by-Side Live Previews */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Original Card */}
            <div className="bg-white rounded-3xl border border-neutral-100 overflow-hidden flex flex-col shadow-sm">
              <div className="p-4 border-b border-neutral-50 flex items-center justify-between bg-neutral-50/40">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] bg-neutral-200 text-neutral-800 font-bold px-2 py-0.5 rounded-md uppercase">Original</span>
                  <span className="text-xs font-semibold text-neutral-950 truncate max-w-[140px] sm:max-w-xs">{original.name}</span>
                </div>
                <span className="text-xs font-serif italic text-neutral-400">Before</span>
              </div>
              
              <div className="aspect-square bg-neutral-100 relative flex items-center justify-center p-3">
                <img
                  src={original.previewUrl}
                  alt="Original content placeholder"
                  className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Original Stats Panel */}
              <div className="p-5 grid grid-cols-2 gap-4 border-t border-neutral-50 divide-x divide-neutral-100 bg-white">
                <div>
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider block mb-0.5">File Format</span>
                  <span className="text-sm font-medium text-neutral-900 block font-mono">
                    {original.type.split('/')[1]?.toUpperCase() || 'UNKNOWN'}
                  </span>
                </div>
                <div className="pl-4">
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider block mb-0.5">Asset Weight</span>
                  <span className="text-sm font-bold text-neutral-900 block font-mono">
                    {formatBytes(original.size)}
                  </span>
                </div>
                <div className="pt-3 border-t border-neutral-50">
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider block mb-0.5">Dimensions</span>
                  <span className="text-xs font-medium text-neutral-600 block font-mono">
                    {original.width} × {original.height} px
                  </span>
                </div>
                <div className="pl-4 pt-3 border-t border-neutral-50">
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider block mb-0.5">Fidelity State</span>
                  <span className="text-xs font-medium text-neutral-600 block leading-none">
                    Uncompressed source
                  </span>
                </div>
              </div>
            </div>

            {/* Compressed Result Card */}
            <div className="bg-white rounded-3xl border border-neutral-100 overflow-hidden flex flex-col shadow-sm">
              <div className="p-4 border-b border-neutral-50 flex items-center justify-between bg-neutral-50/40">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] bg-neutral-950 text-white font-bold px-2 py-0.5 rounded-md uppercase">Output Setup</span>
                  <span className="text-xs font-semibold text-neutral-950">fitup-compressed-image.jpg</span>
                </div>
                <span className="text-xs font-serif italic text-neutral-400">After</span>
              </div>
              
              <div className="aspect-square bg-neutral-100 relative flex items-center justify-center p-3">
                <img
                  src={compressed.previewUrl}
                  alt="Compressed output placeholder"
                  className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Compress Ribbon */}
                {compressionRatio > 0 && (
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white font-black text-xs px-3 py-1.5 rounded-full shadow-lg border border-emerald-400 flex items-center space-x-1">
                    <span>-{Math.round(compressionRatio)}%</span>
                  </div>
                )}
              </div>

              {/* Processed Stats Panel */}
              <div className="p-5 grid grid-cols-2 gap-4 border-t border-neutral-50 divide-x divide-neutral-100 bg-white">
                <div>
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider block mb-0.5">Format</span>
                  <span className="text-sm font-black text-neutral-900 block font-mono flex items-center space-x-1">
                    <span>JPEG</span>
                    <ChevronRight className="w-2.5 h-2.5 text-neutral-400" />
                    <span className="text-[10px] bg-red-50 text-red-700 px-1.5 py-0.2 rounded font-sans">JPG</span>
                  </span>
                </div>
                <div className="pl-4">
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider block mb-0.5">Compressed Weight</span>
                  <span className={`text-sm font-black block font-mono ${
                    isOptimalRange ? 'text-emerald-600' : 'text-neutral-900'
                  }`}>
                    {formatBytes(compressed.size)}
                  </span>
                </div>
                <div className="pt-3 border-t border-neutral-50">
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider block mb-0.5">Fidelity Specs</span>
                  <span className="text-xs font-medium text-neutral-600 block leading-tight">
                    Scale: {Math.round(compressed.scaleUsed * 100)}% · Qual: {Math.round(compressed.qualityUsed * 100)}%
                  </span>
                </div>
                <div className="pl-4 pt-3 border-t border-neutral-50">
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider block mb-0.5">Dimensions Setup</span>
                  <span className="text-xs font-bold text-neutral-800 block font-mono">
                    {compressed.width} × {compressed.height} px
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Action Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-neutral-100 max-w-md mx-auto">
            {/* Primary Action: Download JPG */}
            <button
              onClick={onDownload}
              className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-black hover:bg-neutral-900 text-white font-bold text-sm tracking-wide shadow-md transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download JPG</span>
            </button>

            {/* Secondary Action: Reset */}
            <button
              onClick={onReset}
              className="w-full sm:w-auto py-3.5 px-6 rounded-xl bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-200 font-semibold text-sm tracking-wide transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Upload Another Image</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
