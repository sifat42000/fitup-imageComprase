/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ImageFile, CompressedResult, AppState } from './types';
import { compressProductImage, loadImage } from './utils/compressor';
import Header from './components/Header';
import Hero from './components/Hero';
import UploadArea from './components/UploadArea';
import ResultSection from './components/ResultSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import { 
  AlertCircle, 
  Sparkles, 
  ExternalLink,
  HelpCircle,
  TrendingUp,
  X
} from 'lucide-react';
import { motion } from 'motion/react';

// Selected High-Fashion CORS-aligned Unsplash image samples for instant e-commerce testing
const FASHION_SAMPLES = [
  {
    id: 'yellow-dress',
    name: 'summer-linen-dress.jpg',
    label: 'Summer Dress',
    src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
    category: 'Apparel'
  },
  {
    id: 'luxury-bag',
    name: 'minimalist-leather-handbag.jpg',
    label: 'Leather Handbag',
    src: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
    category: 'Accessories'
  },
  {
    id: 'jacket',
    name: 'classic-luxury-trenchcoat.jpg',
    label: 'Classic Trenchcoat',
    src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
    category: 'Outerwear'
  }
];

export default function App() {
  const [appState, setAppState] = useState<AppState>('idle');
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [compressedResult, setCompressedResult] = useState<CompressedResult | null>(null);
  const [progressMsg, setProgressMsg] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSampleLoading, setIsSampleLoading] = useState<boolean>(false);

  // Core handler: processes a raw client selected file & triggers optimized canvas reduction
  const processImageFile = async (file: File) => {
    try {
      setAppState('processing');
      setErrorMsg(null);
      setProgressMsg('Reading image layout from client origin...');

      const localUrl = URL.createObjectURL(file);
      
      // Load image off-screen to gather exact pixel bounds
      const img = await loadImage(localUrl);
      const original: ImageFile = {
        file,
        previewUrl: localUrl,
        name: file.name,
        size: file.size,
        type: file.type || 'image/jpeg',
        width: img.naturalWidth,
        height: img.naturalHeight
      };

      setOriginalImage(original);

      // Trigger multi-step scan with real-time process progress hooks
      const result = await compressProductImage(original, (msg) => {
        setProgressMsg(msg);
      });

      setCompressedResult(result);
      setAppState('completed');
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err?.message || 'An unexpected glitch occurred while calibrating image formats.');
      setAppState('error');
    }
  };

  // Helper to draw Unsplash images locally to canvas to bypass CORS limits dynamically
  const processSampleSelect = async (sample: typeof FASHION_SAMPLES[0]) => {
    if (isSampleLoading) return;
    try {
      setIsSampleLoading(true);
      setAppState('processing');
      setErrorMsg(null);
      setProgressMsg(`Synchronizing luxury sample: ${sample.label}...`);

      const img = await loadImage(sample.src);
      
      // Draw to standard canvas to extract raw local blob format
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Canvas 2D rendering buffer allocation failed.');
      }
      ctx.drawImage(img, 0, 0);

      canvas.toBlob(async (blob) => {
        if (!blob) {
          throw new Error('Could not convert fetched sample image to local blob storage.');
        }

        const file = new File([blob], sample.name, { type: 'image/jpeg' });
        setIsSampleLoading(false);
        await processImageFile(file);
      }, 'image/jpeg', 0.95);

    } catch (err: any) {
      setIsSampleLoading(false);
      console.error(err);
      setErrorMsg('Failed to fetch the luxury sample image. Your network may be blocking connection to Unsplash.');
      setAppState('error');
    }
  };

  // Triggers browser download dialog with high-fidelity optimized image
  const triggerDownload = () => {
    if (!compressedResult || !originalImage) return;
    
    const link = document.createElement('a');
    link.href = compressedResult.previewUrl;
    
    // Explicit branding name mandated: fitup-compressed-image.jpg
    link.download = 'fitup-compressed-image.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Wipes all temporary state matrices, clean up object previews, and returns to main drop window
  const triggerReset = () => {
    if (originalImage?.previewUrl) {
      URL.revokeObjectURL(originalImage.previewUrl);
    }
    if (compressedResult?.previewUrl) {
      URL.revokeObjectURL(compressedResult.previewUrl);
    }
    
    setOriginalImage(null);
    setCompressedResult(null);
    setAppState('idle');
    setErrorMsg(null);
    setProgressMsg('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50/50">
      
      {/* 1. Header Component */}
      <Header />

      {/* 2. Main Page Body Container */}
      <main className="flex-grow pb-16">
        
        {/* Hero Banner Section */}
        <Hero />

        {/* Dynamic State Management Render Block */}
        <div className="max-w-7xl mx-auto">
          {/* Error Banner Dialogue */}
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xl mx-auto mb-6 px-4"
            >
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start space-x-3 text-red-950 shadow-sm relative">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-red-800">Calibration Error</h4>
                  <p className="text-xs mt-1 text-red-700 leading-relaxed font-normal">{errorMsg}</p>
                </div>
                <button 
                  onClick={() => setErrorMsg(null)}
                  className="p-1 hover:bg-red-100 rounded-md transition-colors text-red-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STATE A: IDLE / ERR (Show Upload Area and Samples) */}
          {(appState === 'idle' || appState === 'error') && (
            <div className="space-y-10">
              <UploadArea 
                onFileSelect={processImageFile} 
                onError={(err) => {
                  setErrorMsg(err);
                  setAppState('error');
                }} 
              />

              {/* High-Fidelity Fashion Samples Panel */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="max-w-xl mx-auto px-4"
              >
                <div className="bg-white p-5 rounded-2xl border border-neutral-100 shadow-sm text-center">
                  <p className="text-xs font-bold text-neutral-800 tracking-wide uppercase mb-3.5 flex items-center justify-center space-x-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-neutral-600" />
                    <span>No images ready? Try a luxury e-commerce sample:</span>
                  </p>
                  
                  <div className="grid grid-cols-3 gap-3">
                    {FASHION_SAMPLES.map((sample) => (
                      <button
                        key={sample.id}
                        disabled={isSampleLoading}
                        onClick={() => processSampleSelect(sample)}
                        className="group flex flex-col items-center bg-neutral-50/50 hover:bg-neutral-50 border border-neutral-100 hover:border-neutral-300 rounded-xl p-2 transition-all duration-300 cursor-pointer disabled:opacity-50"
                      >
                        <div className="w-full aspect-[4/5] rounded-lg overflow-hidden bg-neutral-200 mb-2 relative">
                          <img
                            src={sample.src}
                            alt={sample.label}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-1 left-1 bg-white/90 backdrop-blur-xs px-1.5 py-0.5 rounded text-[8px] font-bold text-neutral-600 uppercase tracking-widest scale-90">
                            {sample.category}
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-neutral-800 leading-none truncate max-w-full group-hover:text-black">
                          {sample.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* STATE B: PROCESSING & STATE C: COMPLETED (Delegates entirely to ResultSection) */}
          {(appState === 'processing' || appState === 'completed') && (
            <ResultSection 
              original={originalImage!}
              compressed={compressedResult}
              progressMsg={progressMsg}
              onDownload={triggerDownload}
              onReset={triggerReset}
            />
          )}

        </div>

        {/* 3. Knowledge Base FAQ Grid Panel */}
        <FaqSection />

      </main>

      {/* 4. Footer Component */}
      <Footer />

    </div>
  );
}
