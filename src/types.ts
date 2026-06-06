/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ImageFile {
  file: File;
  previewUrl: string;
  name: string;
  size: number; // in bytes
  type: string;
  width: number;
  height: number;
}

export interface CompressedResult {
  blob: Blob;
  previewUrl: string;
  size: number; // in bytes
  width: number;
  height: number;
  qualityUsed: number;
  scaleUsed: number;
  isCustomTargetAchieved: boolean;
  statusMessage: string;
  warning?: string;
  processingTimeMs: number;
}

export type AppState = 'idle' | 'processing' | 'completed' | 'error';
