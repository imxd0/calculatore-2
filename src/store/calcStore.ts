import { create } from 'zustand';
import type { HistoryItem, Theme } from '../types';
import { evaluate } from '../utils/calculator';

interface CalcState {
  expression: string;
  result: string;
  theme: Theme;
  history: HistoryItem[];
  historySearch: string;
  historyOpen: boolean;
  error: string | null;

  appendToExpression: (value: string) => void;
  setExpression: (value: string) => void;
  clearAll: () => void;
  deleteLast: () => void;
  calculate: () => void;
  toggleTheme: () => void;
  setHistorySearch: (value: string) => void;
  toggleHistory: () => void;
  restoreHistoryItem: (item: HistoryItem) => void;
  deleteHistoryItem: (id: string) => void;
  clearHistory: () => void;
  copyResult: () => void;
}

function loadHistory(): HistoryItem[] {
  try {
    const stored = localStorage.getItem('calc-history');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveHistory(history: HistoryItem[]): void {
  localStorage.setItem('calc-history', JSON.stringify(history));
}

function loadTheme(): Theme {
  const stored = localStorage.getItem('calc-theme') as Theme | null;
  return stored || 'dark';
}

export const useCalcStore = create<CalcState>((set, get) => ({
  expression: '',
  result: '0',
  theme: loadTheme(),
  history: loadHistory(),
  historySearch: '',
  historyOpen: false,
  error: null,

  appendToExpression: (value) => {
    const state = get();
    if (state.error) {
      set({ expression: value, result: '0', error: null });
      return;
    }
    set({ expression: state.expression + value, error: null });
  },

  setExpression: (value) => {
    set({ expression: value, error: null });
  },

  clearAll: () => {
    set({ expression: '', result: '0', error: null });
  },

  deleteLast: () => {
    const state = get();
    if (state.error) {
      set({ expression: '', result: '0', error: null });
      return;
    }
    const multiCharFuncs = ['sin(', 'cos(', 'tan(', 'asin(', 'acos(', 'atan(', 'log(', 'ln(', 'sqrt(', 'abs(', 'fact(', 'e+'];
    let newExpr = state.expression;
    for (const func of multiCharFuncs) {
      if (newExpr.endsWith(func)) {
        newExpr = newExpr.slice(0, -func.length);
        set({ expression: newExpr, error: null });
        return;
      }
    }
    set({ expression: newExpr.slice(0, -1), error: null });
  },

  calculate: () => {
    const state = get();
    if (!state.expression) return;

    try {
      const result = evaluate(state.expression);
      const historyItem: HistoryItem = {
        id: Date.now().toString(),
        expression: state.expression,
        result,
        timestamp: Date.now(),
      };
      const newHistory = [historyItem, ...state.history].slice(0, 100);
      saveHistory(newHistory);
      set({ result, expression: '', history: newHistory, error: null });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error';
      set({ error: message, result: 'Error' });
    }
  },

  toggleTheme: () => {
    const newTheme = get().theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('calc-theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
    set({ theme: newTheme });
  },

  setHistorySearch: (value) => {
    set({ historySearch: value });
  },

  toggleHistory: () => {
    set({ historyOpen: !get().historyOpen });
  },

  restoreHistoryItem: (item) => {
    set({ expression: item.expression, result: item.result, error: null });
  },

  deleteHistoryItem: (id) => {
    const newHistory = get().history.filter((h) => h.id !== id);
    saveHistory(newHistory);
    set({ history: newHistory });
  },

  clearHistory: () => {
    saveHistory([]);
    set({ history: [] });
  },

  copyResult: () => {
    const state = get();
    const textToCopy = state.error ? '' : state.result;
    if (textToCopy && textToCopy !== 'Error') {
      navigator.clipboard.writeText(textToCopy).catch(() => {});
    }
  },
}));
