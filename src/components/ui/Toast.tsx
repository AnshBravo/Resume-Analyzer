import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
  duration?: number; // Optional automatic timeout decay
}

export const Toast: React.FC<ToastProps> = ({ message, onClose, duration = 6000 }) => {
  // Automatically close the toast panel if left unattended
  useEffect(() => {
    if (!message) return;
    
    const timeoutTimer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timeoutTimer);
  }, [message, duration, onClose]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="fixed top-6 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-[100] pointer-events-none"
        >
          {/* Main Card Backdrop Frame */}
          <div className="bg-neutral-950 border border-rose-900/40 rounded-xl p-4 shadow-2xl shadow-rose-950/20 flex items-start gap-3 backdrop-blur-md pointer-events-auto">
            <AlertCircle className="text-rose-500 shrink-0 mt-0.5 animate-pulse" size={16} />
            
            <div className="flex-1 text-left">
              <span className="text-[10px] font-mono tracking-widest text-rose-400 font-bold uppercase block">
                Engine Exception Alert
              </span>
              <p className="text-xs text-neutral-300 mt-1 leading-relaxed font-light">
                {message}
              </p>
            </div>

            <button 
              onClick={onClose}
              className="text-neutral-500 hover:text-neutral-200 transition-colors shrink-0 p-0.5 rounded-md hover:bg-neutral-900"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};