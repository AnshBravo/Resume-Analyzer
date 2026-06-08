import { useState, useRef } from 'react';
import type { DragEvent, ChangeEvent } from 'react';

interface UseResumeDropzoneProps {
  onFileAccepted?: (file: File) => void;
}

export function useResumeDropzone({ onFileAccepted }: UseResumeDropzoneProps = {}) {
  const [isDragActive, setIsDragActive] = useState<boolean>(false);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateAndSetFile = (selectedFile: File) => {
    const allowedTypes = [
      'application/pdf', 
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (allowedTypes.includes(selectedFile.type) || selectedFile.name.endsWith('.docx')) {
      setFile(selectedFile);
      if (onFileAccepted) {
        onFileAccepted(selectedFile);
      }
    } else {
      alert("Please upload a PDF or DOCX file.");
    }
  };

  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const triggerFileBrowser = () => {
    fileInputRef.current?.click();
  };

  const clearFile = () => {
    setFile(null);
  };

  return {
    file,
    isDragActive,
    fileInputRef,
    handleDrag,
    handleDrop,
    handleChange,
    triggerFileBrowser,
    clearFile
  };
}