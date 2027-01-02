import { ChangeEvent, useState } from 'react';
import {
  formatStorageError,
  uploadAssetWithProgress,
  UploadCategory,
  validateUploadFile,
} from '../../lib/firebase';

interface UploadResult {
  downloadUrl: string;
  storagePath: string;
  fileSizeLabel: string;
}

interface UploadProgressControlProps {
  label: string;
  folder: string;
  accept: string;
  category: UploadCategory;
  onUploaded: (res: UploadResult) => void;
  disabled?: boolean;
}

export function UploadProgressControl({
  label,
  folder,
  accept,
  category,
  onUploaded,
  disabled = false,
}: UploadProgressControlProps) {
  const [progress, setProgress] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [lastFile, setLastFile] = useState<File | null>(null);
  const [lastSuccess, setLastSuccess] = useState('');

  const runUpload = async (file: File) => {
    setErrorMsg('');
    setLastSuccess('');
    const validationErr = validateUploadFile(file, category);
    if (validationErr) {
      setErrorMsg(validationErr);
      return;
    }
    setLastFile(file);
    setUploading(true);
    setProgress(0);
    try {
      const res = await uploadAssetWithProgress(file, folder, category, (pct) => setProgress(pct));
      setLastSuccess(`Uploaded ${file.name} (${res.fileSizeLabel})`);
      setProgress(100);
      onUploaded(res);
    } catch (err) {
      setErrorMsg(formatStorageError(err));
      setProgress(null);
    } finally {
      setUploading(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void runUpload(file);
    }
    e.target.value = '';
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-3">
        <label
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border text-xs font-label transition-colors ${
            disabled || uploading
              ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
              : 'bg-white text-[#0B2D63] border-[#0B2D63] hover:bg-[#F0F3FF] cursor-pointer'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            upload_file
          </span>
          <span>{uploading ? 'Uploading…' : label}</span>
          <input
            type="file"
            accept={accept}
            disabled={disabled || uploading}
            onChange={handleChange}
            className="hidden"
          />
        </label>
        {lastFile && errorMsg && !uploading && (
          <button
            type="button"
            onClick={() => void runUpload(lastFile)}
            className="px-3 py-1.5 rounded-sm bg-amber-600 hover:bg-amber-700 text-white text-xs font-label cursor-pointer"
          >
            Retry Upload
          </button>
        )}
      </div>

      {progress !== null && (
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0B2D63] transition-all duration-200"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
          <span className="font-mono text-[11px] text-slate-600 w-10 text-right tabular-nums">
            {progress}%
          </span>
        </div>
      )}

      {lastSuccess && (
        <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-sm px-2.5 py-1.5">
          {lastSuccess}
        </p>
      )}
      {errorMsg && (
        <p className="text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-sm px-2.5 py-1.5">
          {errorMsg}
        </p>
      )}
    </div>
  );
}
