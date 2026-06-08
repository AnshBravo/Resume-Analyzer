import { motion } from 'framer-motion';
import { useResumeDropzone } from '../hooks/useResumeDropZone';

interface ResumeDropzoneProps {
  onFileProcessed?: (file: File) => void;
  onClear?: () => void;
}

export default function ResumeDropzone({ onFileProcessed, onClear }: ResumeDropzoneProps) {
  const {
    file,
    isDragActive,
    fileInputRef,
    handleDrag,
    handleDrop,
    handleChange,
    triggerFileBrowser,
    clearFile
  } = useResumeDropzone({ onFileAccepted: onFileProcessed });

  return (
    <div className="w-full max-w-md mx-auto mt-8 px-4">
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.docx"
        onChange={handleChange}
      />

      <motion.div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerFileBrowser}
        animate={{
  scale: isDragActive ? 1.01 : 1,
  borderColor: isDragActive ? '#9f1239' : 'rgba(251, 113, 133, 0.2)', // rose-800 to rose-100/40
  backgroundColor: isDragActive ? 'rgba(254, 242, 244, 0.6)' : 'rgba(255, 255, 255, 0.6)' // rose-50 to white/60
}}
        transition={{ duration: 0.2 }}
        className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer backdrop-blur-sm shadow-sm flex flex-col items-center justify-center min-h-[200px]"
      >
        {file ? (
          /* File Uploaded State */
          <div className="space-y-3">
            <svg className="mx-auto h-12 w-12 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm font-semibold text-slate-800 truncate max-w-62.5 mx-auto">
              {file.name}
            </p>
            <button 
              onClick={(e) => { 
                e.stopPropagation(); 
                clearFile(); 
                if (onClear) {
                  onClear();
                }
              }}
              className="text-xs font-medium text-rose-500 hover:underline mt-1"
            >
              Remove file
            </button>
          </div>
        ) : (
          /* Empty / Ready State */
          <div className="space-y-4">
            <div className="p-3 bg-slate-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto text-slate-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Drag & drop your resume, or <span className="text-indigo-600">browse</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">Supports PDF, DOCX up to 10MB</p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}