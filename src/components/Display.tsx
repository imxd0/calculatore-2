import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { useCalcStore } from '../store/calcStore';

export default function Display() {
  const { expression, result, error, copyResult } = useCalcStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    copyResult();
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const hasExpression = expression.length > 0;
  const displayResult = error || result;

  return (
    <div className="relative px-3 pt-4 pb-2">
      {/* Copy button */}
      <div className="flex justify-end mb-1">
        {hasExpression && (
          <button
            onClick={handleCopy}
            className="p-1 rounded-md hover:bg-surface-elevated dark:hover:bg-surface-elevated-dark
              transition-colors duration-200 text-text-secondary dark:text-text-secondary-dark"
            aria-label="Copy result to clipboard"
            title="Copy result"
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Check size={14} className="text-accent" />
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Copy size={14} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        )}
      </div>

      {/* Expression */}
      {hasExpression && (
        <div className="text-right min-h-[22px] mb-0.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={expression}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15 }}
              className="text-sm text-text-secondary dark:text-text-secondary-dark font-light tracking-wide truncate"
            >
              {expression}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Result */}
      <div className="text-right min-h-[36px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={displayResult}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`font-semibold tracking-tight leading-tight
              ${error
                ? 'text-error text-xl'
                : 'text-2xl sm:text-3xl text-text-primary dark:text-text-primary-dark'
              }`}
          >
            {displayResult}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
