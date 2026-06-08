import { useState, useRef, } from 'react';
import type { DragEvent, ChangeEvent} from 'react'
import { motion } from 'framer-motion';

export default function ResumeDropzone() {
  const [isDragActive, setIsDragActive] = useState<boolean>(false);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle drag events with React's DragEvent type
  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  // Handle dropped files
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  // Handle file selection via click with React's ChangeEvent type
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  // Validation helper enforcing PDF and DOCX
  const validateAndSetFile = (selectedFile: File) => {
    const allowedTypes = [
      'application/pdf', 
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    if (allowedTypes.includes(selectedFile.type)) {
      setFile(selectedFile);
    } else {
      alert("Please upload a PDF or DOCX file.");
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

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
        onClick={onButtonClick}
        animate={{
          scale: isDragActive ? 1.02 : 1,
          borderColor: isDragActive ? '#6366f1' : '#e2e8f0',
          backgroundColor: isDragActive ? 'rgba(243, 244, 246, 0.6)' : 'rgba(255, 255, 255, 0.7)'
        }}
        transition={{ duration: 0.2 }}
        className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer backdrop-blur-sm shadow-sm transition-colors duration-200 flex flex-col items-center justify-center min-h-[200px]"
      >
        {file ? (
          /* File Uploaded State */
          <div className="space-y-3">
            <svg className="mx-auto h-12 w-12 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm font-semibold text-slate-800 truncate max-w-[250px] mx-auto">
              {file.name}
            </p>
            <button 
              onClick={(e) => { 
                e.stopPropagation(); 
                setFile(null); 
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