import { useEffect } from 'react';
import { useCalcStore } from '../store/calcStore';

export function useKeyboard() {
  const {
    appendToExpression,
    deleteLast,
    clearAll,
    calculate,
    toggleTheme,
    toggleHistory,
  } = useCalcStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;

      if (e.ctrlKey || e.metaKey) {
        switch (key) {
          case 'h':
            e.preventDefault();
            toggleHistory();
            return;
          case 'd':
            e.preventDefault();
            toggleTheme();
            return;
        }
      }

      if (/^[0-9]$/.test(key)) {
        e.preventDefault();
        appendToExpression(key);
        return;
      }

      switch (key) {
        case '+':
          e.preventDefault();
          appendToExpression('+');
          break;
        case '-':
          e.preventDefault();
          appendToExpression('−');
          break;
        case '*':
          e.preventDefault();
          appendToExpression('×');
          break;
        case '/':
          e.preventDefault();
          appendToExpression('÷');
          break;
        case '.':
          e.preventDefault();
          appendToExpression('.');
          break;
        case '(':
          e.preventDefault();
          appendToExpression('(');
          break;
        case ')':
          e.preventDefault();
          appendToExpression(')');
          break;
        case '^':
          e.preventDefault();
          appendToExpression('^');
          break;
        case '%':
          e.preventDefault();
          appendToExpression('%');
          break;
        case 'Enter':
        case '=':
          e.preventDefault();
          calculate();
          break;
        case 'Backspace':
          e.preventDefault();
          deleteLast();
          break;
        case 'Delete':
        case 'Escape':
        case 'c':
        case 'C':
          if (!e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            clearAll();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [appendToExpression, deleteLast, clearAll, calculate, toggleTheme, toggleHistory]);
}
