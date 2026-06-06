/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface UploadAreaProps {
  onFileSelect: (file: File) => void;
  onError: (errMsg: string) => void;
}

export default function UploadArea({ onFileSelect, onError }: UploadAreaProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File | null | undefined) => {
    if (!file) return;

    // Direct support check
    const supportedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!supportedTypes.includes(file.type)) {
      onError(
        `Unsupported file type (${file.type || 'unknown'}). Please upload a PNG, JPG, JPEG, or WEBP image.`
      );
      return;
    }

    // Maximum file limit (e.g. 50MB protection)
    const maxSize = 50 * 1024 * 1024;
    if (file.size > maxSize) {
      onError('The selected file size exceeds the 50MB limit. Please upload a smaller layout image.');
      return;
    }

    onFileSelect(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const onDragLeave = () => {
    setIsDragActive(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const triggerFileSelection = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4">
      {/* Upload Container Card with Motion Animations */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={triggerFileSelection}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center transition-all duration-300 ${
          isDragActive
            ? 'border-neutral-900 bg-neutral-50/80 scale-[1.01]'
            : 'border-neutral-200 bg-white hover:border-neutral-400 hover:bg-neutral-50/50'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={onFileInputChange}
          accept=".png,.jpg,.jpeg,.webp"
          className="hidden"
        />

        {/* Visual Stack */}
        <div className="flex flex-col items-center">
          {/* Animated Glow Wrapper for Upload Icon */}
          <div className="relative mb-5 p-4 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-center transition-colors">
            <Upload className="w-6 h-6 text-neutral-800" />
            <div className="absolute inset-0 bg-neutral-900/10 rounded-xl filter blur-md -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          <p className="text-sm font-semibold text-neutral-900 mb-1.5 flex items-center justify-center">
            Drag & drop product image here <span className="hidden sm:inline-block ml-1 text-xs">or click to browse</span>
          </p>
          <p className="text-xs text-neutral-400 font-normal mb-6">
            Supports PNG, JPG, JPEG, and WEBP formats up to 50MB
          </p>

          {/* Quick Info Grid for Branding */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-sm pt-4 border-t border-neutral-100">
            <div className="flex items-center space-x-2 text-left bg-neutral-50 py-2 px-3 rounded-lg border border-neutral-100">
              <Sparkles className="w-3.5 h-3.5 text-neutral-600 flex-shrink-0" />
              <div>
                <p className="text-[10px] font-bold tracking-tight text-neutral-900 uppercase">Automated Format</p>
                <p className="text-[10px] text-neutral-500">Converts to JPG</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-left bg-neutral-50 py-2 px-3 rounded-lg border border-neutral-100">
              <ImageIcon className="w-3.5 h-3.5 text-neutral-600 flex-shrink-0" />
              <div>
                <p className="text-[10px] font-bold tracking-tight text-neutral-900 uppercase">Target Scale</p>
                <p className="text-[10px] text-neutral-500">80KB – 100KB</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Safety Notice Inline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-4 flex items-center justify-center space-x-2 text-neutral-500 text-xs text-center"
      >
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
        <span>Your images are processed locally on your client machine. No server uploads.</span>
      </motion.div>
    </div>
  );
}
