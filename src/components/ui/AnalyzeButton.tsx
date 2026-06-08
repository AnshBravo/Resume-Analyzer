import { motion } from 'framer-motion';

interface AnalyzeButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export default function AnalyzeButton({ onClick, disabled, isLoading }: AnalyzeButtonProps) {
  return (
    <div className="w-full max-w-md mx-auto mt-6 px-4">
      <motion.button
        type="button"
        onClick={onClick}
        disabled={disabled || isLoading}
        whileHover={disabled || isLoading ? {} : { scale: 1.01, translateY: -1 }}
        whileTap={disabled || isLoading ? {} : { scale: 0.99 }}
        className="w-full relative overflow-hidden rounded-xl py-3.5 px-6 font-semibold tracking-wide text-sm shadow-xs transition-all duration-200 border border-rose-200/40 cursor-pointer flex items-center justify-center gap-2
          bg-linear-to-r from-rose-900 via-red-950 to-rose-900 text-white hover:opacity-95 focus:outline-hidden focus:ring-2 focus:ring-rose-500 focus:ring-offset-2
          disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      >
        {isLoading ? (
          <>
            {/* Loading Spinner */}
            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>Analyzing Profile...</span>
          </>
        ) : (
          <>
            <span>Analyze Resume</span>
            {/* Arrow Icon */}
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </>
        )}
      </motion.button>
    </div>
  );
}