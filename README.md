# SciCalc — Scientific Calculator

Hello everyone, I'm Imad and I'm enjoy to try my calculator.

A modern, responsive scientific calculator built with React, TypeScript, Tailwind CSS, Zustand, Framer Motion, and Lucide Icons.

![License](https://img.shields.io/badge/license-MIT-blue)
![React](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4)

## Features

### Scientific Functions
- **Trigonometric:** sin, cos, tan, asin, acos, atan
- **Logarithmic:** log (base 10), ln (natural)
- **Power & Root:** x², xʸ, √x
- **Other:** factorial (!), absolute value (|x|), percentage (%), π, e, random number, EXP (scientific notation)

### Standard Operations
- Addition, Subtraction, Multiplication, Division
- Parentheses for grouping
- Decimal point support
- Ans (recall last answer)

### History Panel
- Collapsible sidebar with search
- Each item shows expression, result, and timestamp
- Click to restore any previous calculation
- Copy result, delete single item, or clear all
- Persisted in Local Storage

### Extra Features
- Dark / Light mode toggle
- Keyboard shortcuts support
- Copy result to clipboard
- Smooth animations with Framer Motion
- Error handling for invalid expressions
- Accessibility support (ARIA labels, keyboard navigation)
- Responsive design for desktop, tablet, and mobile

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Input numbers |
| `+ - * /` | Operators |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete last |
| `Escape` or `C` | Clear all |
| `Ctrl+H` | Toggle history |
| `Ctrl+D` | Toggle theme |
| `(` `)` | Parentheses |
| `^` | Power |
| `%` | Percentage |

## Tech Stack

- **React 19** — UI framework
- **TypeScript** — Type safety
- **Tailwind CSS 4** — Styling
- **Zustand** — State management
- **Framer Motion** — Animations
- **Lucide React** — Icons
- **Vite** — Build tool

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/yourusername/scicalc.git
cd scicalc
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx        # Top bar with theme and history toggles
│   ├── Display.tsx       # Expression and result display
│   ├── ButtonGrid.tsx    # Calculator keypad (basic + scientific)
│   └── HistoryPanel.tsx  # Collapsible history sidebar
├── store/
│   └── calcStore.ts      # Zustand store with localStorage
├── utils/
│   └── calculator.ts     # Expression parser and evaluator
├── hooks/
│   └── useKeyboard.ts    # Keyboard shortcut handler
├── types.ts              # TypeScript interfaces
├── App.tsx               # Main layout
├── index.css             # Tailwind + custom styles
└── main.tsx              # Entry point
```

## License

MIT
