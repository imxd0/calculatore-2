export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export type Theme = 'light' | 'dark';

export type ButtonType = 'number' | 'operator' | 'function' | 'equals' | 'clear' | 'delete';

export interface CalcButton {
  label: string;
  value: string;
  type: ButtonType;
  span?: number;
  ariaLabel?: string;
}
