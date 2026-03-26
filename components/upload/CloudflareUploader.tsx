'use client';

import { useState, useCallback } from 'react';

interface UploadProps {
  onUploadSuccess: (url: string) => void;
  accept?: string;
  maxFiles?: number;
}

export function CloudflareUploader({ onUploadSuccess, accept = "image/*,video/*", maxFiles = 1 }: UploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setIsUploading(true);
    setProgress(0);
    setError(null);

    try {
      // 1. Get the presigned URL or direct upload URL from your Next.js API
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          filename: file.name,
          contentType: file.type || 'application/octet-stream'
        })
      });

      if (!response.ok) throw new Error('Failed to get upload URL');
      const { uploadUrl, fileId } = await response.json();

      // 2. Upload the file directly to Cloudflare
      // We use XMLHttpRequest here to track upload progress accurately
      const uploadResult = await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        
        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            const percentComplete = Math.round((event.loaded / event.total) * 100);
            setProgress(percentComplete);
          }
        });

        xhr.addEventListener('load', () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve();
          } else {
            reject(new Error(`Upload failed with status ${xhr.status}`));
          }
        });

        xhr.addEventListener('error', () => reject(new Error('Network error during upload')));
        
        xhr.open('PUT', uploadUrl, true);
        xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
        xhr.send(file);
      });

      // 3. Optional: Confirm upload with your backend if needed
      // await fetch('/api/upload/confirm', { method: 'POST', body: JSON.stringify({ fileId }) });

      // Build the final public URL (adjust based on your Cloudflare setup)
      const finalUrl = `${process.env.NEXT_PUBLIC_CLOUDFLARE_R2_PUBLIC_URL}/${fileId}`;
      onUploadSuccess(finalUrl);

    } catch (err: any) {
      console.error('Upload Error:', err);
      setError(err.message || 'An error occurred during upload');
    } finally {
      setIsUploading(false);
      setProgress(0);
    }
  }, [onUploadSuccess]);

  return (
    <div className="w-full max-w-md rounded-lg border-2 border-dashed border-slate-300 p-6 text-center hover:bg-slate-50 transition-colors">
      <input
        type="file"
        id="file-upload"
        className="hidden"
        onChange={handleFileChange}
        disabled={isUploading}
        accept={accept}
      />
      
      <label 
        htmlFor="file-upload"
        className={`flex flex-col items-center justify-center cursor-pointer ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2 text-slate-400"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
        <span className="text-sm font-medium text-slate-700">
          {isUploading ? 'Uploading...' : 'Click or drop file to upload'}
        </span>
        <span className="text-xs text-slate-500 mt-1">
          Bypasses server limits for large files
        </span>
      </label>

      {isUploading && (
        <div className="mt-4 w-full bg-slate-200 rounded-full h-2.5">
          <div 
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
          <div className="text-xs text-slate-500 mt-1">{progress}%</div>
        </div>
      )}

      {error && (
        <div className="mt-4 text-sm text-red-500 bg-red-50 p-2 rounded">
          {error}
        </div>
      )}
    </div>
  );
}
