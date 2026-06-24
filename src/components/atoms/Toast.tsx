import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

export interface ToastProps {
  id?: string;
  message: string;
  type?: 'success' | 'error' | 'info';
  isOpen: boolean;
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  isOpen,
  onClose,
  duration = 3000,
}) => {
  useEffect(() => {
    if (isOpen && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  const typeConfig = {
    success: {
      bg: 'bg-success-light border-success/30 text-success',
      icon: <CheckCircle className="w-5 h-5 text-success" />,
    },
    error: {
      bg: 'bg-danger-light border-danger/30 text-danger',
      icon: <AlertTriangle className="w-5 h-5 text-danger" />,
    },
    info: {
      bg: 'bg-info-light border-info/30 text-info',
      icon: <Info className="w-5 h-5 text-info" />,
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed bottom-20 left-4 right-4 z-50 max-w-[398px] mx-auto"
        >
          <div className={`flex items-start gap-3 p-4 rounded-md border shadow-md backdrop-blur-sm ${typeConfig[type].bg}`}>
            {/* Icon */}
            <div className="flex-shrink-0 mt-0.5">
              {typeConfig[type].icon}
            </div>

            {/* Message */}
            <div className="flex-grow font-body text-xs font-medium leading-relaxed">
              {message}
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="flex-shrink-0 text-current opacity-60 hover:opacity-100 transition-opacity p-0.5 rounded-full hover:bg-black/5"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
