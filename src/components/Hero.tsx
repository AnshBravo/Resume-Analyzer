import { motion } from 'framer-motion';
import ResumeDropzone from './Dropzone';
import AnalyzeButton from './ui/AnalyzeButton';

interface HeroProps {
  selectedFile: File | null;
  onFileAccepted: (file: File) => void;
  onClear: () => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}



export default function Hero({ selectedFile, onFileAccepted, onClear, onAnalyze, isAnalyzing }: HeroProps) {

  return (
    <section
      id="upload"
      style={{ fontFamily: "'Google Sans', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
      className="flex flex-col items-center pt-30 pb-10 gap-6 min-h-screen bg-linear-to-br from-white via-rose-100 to-cyan-50 px-4"
    >
      
      {/* Heading: Animates immediately */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-5xl md:text-6xl font-extrabold tracking-tight bg-linear-to-r from-rose-900 via-red-950 to-rose-600 bg-clip-text text-transparent text-center"
      >
        Resume Analyzer
      </motion.h1>

      {/* Subtitle: Animates with a slight built-in delay */}
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className="text-lg md:text-xl font-medium text-[#5E5C6C] max-w-md text-center leading-relaxed"
      >
        The perfect tool to help you land your dream job!
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        className="w-full"
      >
        <ResumeDropzone onFileProcessed={onFileAccepted} onClear={onClear} />
      </motion.div>

      {selectedFile && (
        <div className="w-full max-w-md mx-auto px-4">
          <AnalyzeButton onClick={onAnalyze} disabled={!selectedFile} isLoading={isAnalyzing} />
          <p className="text-center text-sm text-slate-500 mt-3">
            {isAnalyzing ? 'Analyzing your resume, please wait...' : 'Click analyze to generate your resume performance report.'}
          </p>
        </div>
      )}
      
    </section>
  );
}