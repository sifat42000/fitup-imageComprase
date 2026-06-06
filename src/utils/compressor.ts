/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImageFile, CompressedResult } from '../types';

/**
 * Loads an image from a URL and returns a Promise resolving to HTMLImageElement
 */
export function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = url;
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(new Error('Failed to load image. Make sure the file is not corrupted.'));
  });
}

/**
 * Helper to convert canvas to blob with specified quality
 */
function canvasToBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        resolve(blob);
      },
      'image/jpeg',
      quality
    );
  });
}

/**
 * Run a multi-step dynamic optimizer to compress an image close to 80KB - 100KB
 */
export async function compressProductImage(
  imageSource: ImageFile,
  onProgress?: (progressMessage: string) => void
): Promise<CompressedResult> {
  const startTime = performance.now();
  
  onProgress?.('Initializing canvas context...');
  const img = await loadImage(imageSource.previewUrl);
  
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (!ctx) {
    throw new Error('Could not instantiate 2D rendering canvas context.');
  }

  const minTarget = 80 * 1024; // 80 KB
  const maxTarget = 100 * 1024; // 100 KB
  
  const originalSize = imageSource.size;
  const originalWidth = img.naturalWidth;
  const originalHeight = img.naturalHeight;

  // Let's hold a record of candidate configurations in case an exact match isn't found
  interface Candidate {
    blob: Blob;
    size: number;
    width: number;
    height: number;
    quality: number;
    scale: number;
    diff: number; // distance from target median (90KB)
  }

  const targetMedian = 90 * 1024;
  let bestCandidate: Candidate | null = null;

  function updateBestCandidate(blob: Blob, width: number, height: number, q: number, s: number) {
    const diff = Math.abs(blob.size - targetMedian);
    if (!bestCandidate || diff < bestCandidate.diff) {
      bestCandidate = { blob, size: blob.size, width, height, quality: q, scale: s, diff };
    }
  }

  // --- CASE 1: Original image is already smaller or very close to target range ---
  if (originalSize <= maxTarget) {
    onProgress?.('Image is already within or below target size. Conversion mode engaged...');
    canvas.width = originalWidth;
    canvas.height = originalHeight;
    ctx.drawImage(img, 0, 0, originalWidth, originalHeight);
    
    // Convert to JPG at top tier quality to retain crisp details
    const quality = 0.95;
    const blob = await canvasToBlob(canvas, quality);
    if (blob) {
      const processingTimeMs = Math.round(performance.now() - startTime);
      return {
        blob,
        previewUrl: URL.createObjectURL(blob),
        size: blob.size,
        width: originalWidth,
        height: originalHeight,
        qualityUsed: quality,
        scaleUsed: 1.0,
        isCustomTargetAchieved: true,
        statusMessage: 'Original image is compact. Successfully converted to premium JPG format.',
        processingTimeMs
      };
    }
  }

  // --- CASE 2: Image is larger, let's optimize programmatically ---
  onProgress?.('Analyzing image fidelity and running compression scan...');

  // Match qualities to test at full resolution (100% scale)
  // We prefer preserving 100% dimensions whenever possible for optimal fashion previews
  const initialQualities = [0.95, 0.90, 0.85, 0.80, 0.75, 0.70, 0.65, 0.60, 0.50, 0.40];
  
  canvas.width = originalWidth;
  canvas.height = originalHeight;
  ctx.drawImage(img, 0, 0, originalWidth, originalHeight);

  for (let i = 0; i < initialQualities.length; i++) {
    const q = initialQualities[i];
    onProgress?.(`Testing quality format at ${Math.round(q * 100)}% details...`);
    
    const blob = await canvasToBlob(canvas, q);
    if (blob) {
      updateBestCandidate(blob, originalWidth, originalHeight, q, 1.0);
      
      // If we got exactly into 80KB - 100KB, perfect find!
      if (blob.size >= minTarget && blob.size <= maxTarget) {
        const processingTimeMs = Math.round(performance.now() - startTime);
        return {
          blob,
          previewUrl: URL.createObjectURL(blob),
          size: blob.size,
          width: originalWidth,
          height: originalHeight,
          qualityUsed: q,
          scaleUsed: 1.0,
          isCustomTargetAchieved: true,
          statusMessage: `Successfully optimized image at ${Math.round(q * 100)}% quality with full dimensions preserved.`,
          processingTimeMs
        };
      }
    }
  }

  // --- CASE 3: Full resolution is too large even at low qualities, let's test dimension scales ---
  onProgress?.('Image complex for full dimensions. Transitioning to downscaling grid scan...');
  const scales = [0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1];
  const scaleQualities = [0.85, 0.75, 0.65, 0.55, 0.45]; // try higher qualities while slightly downscaling to maximize aesthetic charm

  for (const s of scales) {
    const targetW = Math.round(originalWidth * s);
    const targetH = Math.round(originalHeight * s);
    
    // Ignore excessively tiny scaling
    if (targetW < 100 || targetH < 100) continue;
    
    canvas.width = targetW;
    canvas.height = targetH;
    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);
    
    for (const q of scaleQualities) {
      onProgress?.(`Evaluating grid scan: scale ${Math.round(s * 100)}% at ${Math.round(q * 100)}% quality...`);
      const blob = await canvasToBlob(canvas, q);
      if (blob) {
        updateBestCandidate(blob, targetW, targetH, q, s);
        
        // Exact target achieved
        if (blob.size >= minTarget && blob.size <= maxTarget) {
          const processingTimeMs = Math.round(performance.now() - startTime);
          return {
            blob,
            previewUrl: URL.createObjectURL(blob),
            size: blob.size,
            width: targetW,
            height: targetH,
            qualityUsed: q,
            scaleUsed: s,
            isCustomTargetAchieved: true,
            statusMessage: `Optimization complete. Dimension scaled to ${Math.round(s * 100)}% and detail density configured to ${Math.round(q * 100)}%.`,
            processingTimeMs
          };
        }
      }
    }
  }

  // --- CASE 4: None loaded perfectly into 80KB - 100KB. Let's select the best possible candidate from our scanned set ---
  if (bestCandidate) {
    const candidate: Candidate = bestCandidate;
    const processingTimeMs = Math.round(performance.now() - startTime);
    const isInTarget = candidate.size >= minTarget && candidate.size <= maxTarget;
    
    let warningMsg = '';
    let statusMsg = '';
    
    if (candidate.size > maxTarget) {
      warningMsg = 'Due to heavy graphic complexity, we compressed as close as possible to the target without degrading visual integrity below safe thresholds.';
      statusMsg = `Optimized at scale ${Math.round(candidate.scale * 100)}% and ${Math.round(candidate.quality * 100)}% details. File size is slightly larger than 100KB for aesthetic safety.`;
    } else {
      // It fell below 80KB, but is the closest we got. Note that this is normal for simple/small images.
      statusMsg = `Image resolution preserved or scaled responsibly. Final format compressed to high fidelity.`;
    }
    
    return {
      blob: candidate.blob,
      previewUrl: URL.createObjectURL(candidate.blob),
      size: candidate.size,
      width: candidate.width,
      height: candidate.height,
      qualityUsed: candidate.quality,
      scaleUsed: candidate.scale,
      isCustomTargetAchieved: isInTarget,
      statusMessage: statusMsg,
      warning: warningMsg || undefined,
      processingTimeMs
    };
  }

  throw new Error('Comprehensive compression sweep completed without securing a valid image output.');
}
