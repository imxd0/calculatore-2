import { motion, AnimatePresence } from 'framer-motion';
import { Search, Trash2, Copy, Clock, X, ChevronRight } from 'lucide-react';
import { useCalcStore } from '../store/calcStore';
import type { HistoryItem } from '../types';

function formatTimestamp(ts: number): string {
  const date = new Date(ts);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMs / 3600000);
  const diffDay = Math.floor(diffMs / 86400000);

  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function HistoryEntry({ item }: { item: HistoryItem }) {
  const { restoreHistoryItem, deleteHistoryItem } = useCalcStore();

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(item.result).catch(() => {});
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteHistoryItem(item.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20, height: 0 }}
      transition={{ duration: 0.2 }}
      onClick={() => restoreHistoryItem(item)}
      className="group p-3 rounded-xl cursor-pointer
        bg-surface-elevated/50 dark:bg-surface-elevated-dark/50
        hover:bg-surface-elevated dark:hover:bg-surface-elevated-dark
        transition-all duration-200 border border-transparent
        hover:border-primary/20 dark:hover:border-primary/10"
      role="button"
      tabIndex={0}
      aria-label={`Restore calculation: ${item.expression} = ${item.result}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          restoreHistoryItem(item);
        }
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-text-secondary dark:text-text-secondary-dark truncate font-mono">
            {item.expression}
          </p>
          <p className="text-sm sm:text-base font-semibold text-text-primary dark:text-text-primary-dark truncate mt-0.5">
            = {item.result}
          </p>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleCopy}
            className="p-1 rounded-md hover:bg-primary/10 text-text-secondary dark:text-text-secondary-dark
              hover:text-primary transition-colors"
            aria-label="Copy result"
            title="Copy result"
          >
            <Copy size={13} />
          </button>
          <button
            onClick={handleDelete}
            className="p-1 rounded-md hover:bg-error/10 text-text-secondary dark:text-text-secondary-dark
              hover:text-error transition-colors"
            aria-label="Delete history item"
            title="Delete"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-1 mt-1.5">
        <Clock size={10} className="text-text-secondary/50 dark:text-text-secondary-dark/50" />
        <span className="text-[10px] text-text-secondary/60 dark:text-text-secondary-dark/60">
          {formatTimestamp(item.timestamp)}
        </span>
      </div>
    </motion.div>
  );
}

export default function HistoryPanel() {
  const {
    history,
    historySearch,
    historyOpen,
    setHistorySearch,
    toggleHistory,
    clearHistory,
  } = useCalcStore();

  const filteredHistory = history.filter(
    (item) =>
      item.expression.toLowerCase().includes(historySearch.toLowerCase()) ||
      item.result.toLowerCase().includes(historySearch.toLowerCase())
  );

  return (
    <>
      {/* Toggle button - fixed on right side */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleHistory}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40
          bg-primary text-white p-2 rounded-l-xl
          shadow-lg shadow-primary/30 hover:bg-primary-light
          transition-colors duration-200 lg:hidden"
        aria-label="Toggle history panel"
      >
        <ChevronRight
          size={18}
          className={`transition-transform duration-300 ${historyOpen ? 'rotate-180' : ''}`}
        />
      </motion.button>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {historyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleHistory}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Panel */}
      <AnimatePresence>
        {historyOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-80 sm:w-96 z-50
              bg-surface dark:bg-surface-dark
              border-l border-border dark:border-border-dark
              shadow-2xl shadow-black/10 dark:shadow-black/30
              flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border dark:border-border-dark">
              <h2 className="text-lg font-semibold text-text-primary dark:text-text-primary-dark">
                History
              </h2>
              <div className="flex items-center gap-2">
                {history.length > 0 && (
                  <button
                    onClick={clearHistory}
                    className="text-xs text-error hover:text-error/80 px-2 py-1 rounded-lg
                      hover:bg-error/10 transition-colors font-medium"
                    aria-label="Clear all history"
                  >
                    Clear all
                  </button>
                )}
                <button
                  onClick={toggleHistory}
                  className="p-1.5 rounded-lg hover:bg-surface-elevated dark:hover:bg-surface-elevated-dark
                    transition-colors text-text-secondary dark:text-text-secondary-dark"
                  aria-label="Close history panel"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="p-3">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary/50 dark:text-text-secondary-dark/50"
                />
                <input
                  type="text"
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder="Search history..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm
                    bg-surface-elevated dark:bg-surface-elevated-dark
                    text-text-primary dark:text-text-primary-dark
                    placeholder:text-text-secondary/50 dark:placeholder:text-text-secondary-dark/50
                    border border-border dark:border-border-dark
                    focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50
                    transition-all duration-200"
                  aria-label="Search history"
                />
              </div>
            </div>

            {/* History list */}
            <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-2">
              <AnimatePresence mode="popLayout">
                {filteredHistory.length > 0 ? (
                  filteredHistory.map((item) => (
                    <HistoryEntry key={item.id} item={item} />
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-40 text-center"
                  >
                    <Clock
                      size={32}
                      className="text-text-secondary/30 dark:text-text-secondary-dark/30 mb-3"
                    />
                    <p className="text-sm text-text-secondary/60 dark:text-text-secondary-dark/60">
                      {historySearch ? 'No matching results' : 'No history yet'}
                    </p>
                    <p className="text-xs text-text-secondary/40 dark:text-text-secondary-dark/40 mt-1">
                      Calculations will appear here
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-border dark:border-border-dark">
              <p className="text-[10px] text-center text-text-secondary/40 dark:text-text-secondary-dark/40">
                {history.length} calculation{history.length !== 1 ? 's' : ''} saved
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
