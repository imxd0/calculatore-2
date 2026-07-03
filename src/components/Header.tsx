import { motion } from 'framer-motion';
import { Moon, Sun, History } from 'lucide-react';
import { useCalcStore } from '../store/calcStore';

export default function Header() {
  const { theme, toggleTheme, toggleHistory, historyOpen } = useCalcStore();

  return (
    <div className="flex items-center justify-end px-3 py-2">
      <div className="flex items-center gap-1">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="p-1.5 rounded-lg hover:bg-surface-elevated dark:hover:bg-surface-elevated-dark
            transition-colors duration-200 text-text-secondary dark:text-text-secondary-dark"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleHistory}
          className={`p-1.5 rounded-lg transition-colors duration-200
            ${historyOpen
              ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light'
              : 'hover:bg-surface-elevated dark:hover:bg-surface-elevated-dark text-text-secondary dark:text-text-secondary-dark'
            }`}
          aria-label="Toggle history panel"
          title="History (Ctrl+H)"
        >
          <History size={14} />
        </motion.button>
      </div>
    </div>
  );
}
