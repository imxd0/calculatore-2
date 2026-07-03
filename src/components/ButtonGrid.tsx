import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useCalcStore } from '../store/calcStore';
import type { CalcButton } from '../types';

const basicButtons: CalcButton[] = [
  { label: 'C', value: 'C', type: 'clear', ariaLabel: 'clear' },
  { label: '(', value: '(', type: 'function', ariaLabel: 'open parenthesis' },
  { label: ')', value: ')', type: 'function', ariaLabel: 'close parenthesis' },
  { label: '⌫', value: '⌫', type: 'delete', ariaLabel: 'delete' },

  { label: '7', value: '7', type: 'number' },
  { label: '8', value: '8', type: 'number' },
  { label: '9', value: '9', type: 'number' },
  { label: '÷', value: '÷', type: 'operator', ariaLabel: 'divide' },

  { label: '4', value: '4', type: 'number' },
  { label: '5', value: '5', type: 'number' },
  { label: '6', value: '6', type: 'number' },
  { label: '×', value: '×', type: 'operator', ariaLabel: 'multiply' },

  { label: '1', value: '1', type: 'number' },
  { label: '2', value: '2', type: 'number' },
  { label: '3', value: '3', type: 'number' },
  { label: '−', value: '−', type: 'operator', ariaLabel: 'subtract' },

  { label: '0', value: '0', type: 'number', span: 2 },
  { label: '.', value: '.', type: 'number' },
  { label: '+', value: '+', type: 'operator', ariaLabel: 'add' },

  { label: 'EXP', value: 'e+', type: 'function', ariaLabel: 'scientific notation' },
  { label: 'Ans', value: 'Ans', type: 'function', ariaLabel: 'last answer' },
  { label: '%', value: '%', type: 'function', ariaLabel: 'percentage' },
  { label: '=', value: '=', type: 'equals', ariaLabel: 'equals' },
];

const scientificButtons: CalcButton[] = [
  { label: 'sin', value: 'sin(', type: 'function', ariaLabel: 'sine' },
  { label: 'cos', value: 'cos(', type: 'function', ariaLabel: 'cosine' },
  { label: 'tan', value: 'tan(', type: 'function', ariaLabel: 'tangent' },
  { label: 'π', value: 'π', type: 'function', ariaLabel: 'pi' },

  { label: 'asin', value: 'asin(', type: 'function', ariaLabel: 'arc sine' },
  { label: 'acos', value: 'acos(', type: 'function', ariaLabel: 'arc cosine' },
  { label: 'atan', value: 'atan(', type: 'function', ariaLabel: 'arc tangent' },
  { label: 'e', value: 'e', type: 'function', ariaLabel: 'euler number' },

  { label: 'log', value: 'log(', type: 'function', ariaLabel: 'logarithm base 10' },
  { label: 'ln', value: 'ln(', type: 'function', ariaLabel: 'natural logarithm' },
  { label: '√', value: 'sqrt(', type: 'function', ariaLabel: 'square root' },
  { label: 'x²', value: '^2', type: 'function', ariaLabel: 'square' },

  { label: 'xʸ', value: '^', type: 'operator', ariaLabel: 'power' },
  { label: '!', value: 'fact(', type: 'function', ariaLabel: 'factorial' },
  { label: '|x|', value: 'abs(', type: 'function', ariaLabel: 'absolute value' },
  { label: 'Ran', value: 'Ran', type: 'function', ariaLabel: 'random number' },
];

const getButtonStyles = (type: string) => {
  switch (type) {
    case 'number':
      return 'bg-btn-number dark:bg-btn-number-dark text-text-primary dark:text-text-primary-dark hover:bg-surface-elevated dark:hover:bg-surface-elevated-dark active:bg-border dark:active:bg-border-dark shadow-sm';
    case 'operator':
      return 'bg-primary text-white hover:bg-primary-light active:bg-primary-dark shadow-md shadow-primary/20';
    case 'function':
      return 'bg-btn-function dark:bg-btn-function-dark text-text-primary dark:text-text-primary-dark hover:bg-border dark:hover:bg-border-dark active:opacity-80';
    case 'equals':
      return 'bg-accent text-white hover:brightness-110 active:brightness-90 shadow-md shadow-accent/20';
    case 'clear':
      return 'bg-error/10 text-error hover:bg-error/20 active:bg-error/30 dark:bg-error/20 dark:hover:bg-error/30';
    case 'delete':
      return 'bg-btn-function dark:bg-btn-function-dark text-text-primary dark:text-text-primary-dark hover:bg-border dark:hover:bg-border-dark active:opacity-80';
    default:
      return '';
  }
};

function CalcButtonComp({ btn, onPress }: { btn: CalcButton; onPress: (b: CalcButton) => void }) {
  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      onClick={() => onPress(btn)}
      className={`
        ${btn.span === 2 ? 'col-span-2' : ''}
        h-10 sm:h-11 rounded-xl font-medium
        text-xs sm:text-sm
        transition-colors duration-150 ease-out
        focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-1
        dark:focus:ring-offset-secondary
        ${getButtonStyles(btn.type)}
      `}
      aria-label={btn.ariaLabel || btn.label}
      title={btn.ariaLabel || btn.label}
    >
      {btn.label}
    </motion.button>
  );
}

export default function ButtonGrid() {
  const [sciOpen, setSciOpen] = useState(false);
  const {
    appendToExpression,
    setExpression,
    clearAll,
    deleteLast,
    calculate,
    result,
  } = useCalcStore();

  const handleButtonPress = (btn: CalcButton) => {
    switch (btn.value) {
      case 'C':
        clearAll();
        break;
      case '⌫':
        deleteLast();
        break;
      case '=':
        calculate();
        break;
      case 'Ans':
        if (result && result !== 'Error' && result !== 'Infinity' && result !== '-Infinity') {
          setExpression(result);
        }
        break;
      case 'Ran':
        setExpression(Math.random().toFixed(6));
        break;
      case 'e+':
        // EXP: insert scientific notation marker
        appendToExpression('e+');
        break;
      default:
        appendToExpression(btn.value);
    }
  };

  return (
    <div className="px-2.5 pb-3 space-y-1.5">
      {/* Scientific buttons panel */}
      <AnimatePresence>
        {sciOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-4 gap-1.5 pt-1" role="group" aria-label="Scientific buttons">
              {scientificButtons.map((btn, index) => (
                <CalcButtonComp key={`sci-${index}`} btn={btn} onPress={handleButtonPress} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle scientific buttons */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setSciOpen(!sciOpen)}
        className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg
          text-[10px] sm:text-xs font-semibold uppercase tracking-wider
          bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light
          hover:bg-primary/20 dark:hover:bg-primary/30
          transition-colors duration-200"
        aria-label={sciOpen ? 'Hide scientific functions' : 'Show scientific functions'}
        aria-expanded={sciOpen}
      >
        {sciOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
        {sciOpen ? 'Less' : 'Sci'}
      </motion.button>

      {/* Basic buttons */}
      <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Calculator buttons">
        {basicButtons.map((btn, index) => (
          <CalcButtonComp key={`basic-${index}`} btn={btn} onPress={handleButtonPress} />
        ))}
      </div>
    </div>
  );
}
