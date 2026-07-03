import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Display from './components/Display';
import ButtonGrid from './components/ButtonGrid';
import HistoryPanel from './components/HistoryPanel';
import { useKeyboard } from './hooks/useKeyboard';
import { useCalcStore } from './store/calcStore';

function App() {
  const { theme } = useCalcStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useKeyboard();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-2 sm:p-4">
      {/* Background gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/5 dark:bg-accent/10 rounded-full blur-3xl" />
      </div>

      {/* Welcome text */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative text-center"
      >
        <p className="text-sm sm:text-base text-text-secondary dark:text-text-secondary-dark font-light">
          Hello everyone, I'm <span className="font-semibold text-primary dark:text-primary-light">Imad</span> and I'm enjoy to try my calculator
        </p>
      </motion.div>

      {/* Main Calculator */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.15 }}
        className="relative w-full max-w-[280px] sm:max-w-[320px]"
      >
        <div className="glass rounded-2xl shadow-2xl shadow-black/10 dark:shadow-black/40 overflow-hidden">
          <Header />
          <Display />
          <ButtonGrid />
        </div>
      </motion.div>

      <HistoryPanel />
    </div>
  );
}

export default App;
