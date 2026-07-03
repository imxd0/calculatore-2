function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

function factorial(n: number): number {
  if (n < 0) throw new Error('Invalid input for factorial');
  if (n === 0 || n === 1) return 1;
  if (n > 170) throw new Error('Number too large');
  if (!Number.isInteger(n)) {
    return gammaApprox(n + 1);
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function gammaApprox(z: number): number {
  if (z < 0.5) {
    return Math.PI / (Math.sin(Math.PI * z) * gammaApprox(1 - z));
  }
  z -= 1;
  const g = 7;
  const c = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  let x = c[0];
  for (let i = 1; i < g + 2; i++) {
    x += c[i] / (z + i);
  }
  const t = z + g + 0.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
}

function clampResult(value: number): number {
  if (!isFinite(value)) {
    if (isNaN(value)) throw new Error('Invalid operation');
    throw new Error('Overflow');
  }
  return value;
}

function safeEval(expr: string): number {
  try {
    const result = new Function(`return (${expr})`)();
    if (typeof result !== 'number') throw new Error('Invalid result');
    return result;
  } catch {
    throw new Error('Invalid expression');
  }
}

function formatNumber(num: number): string {
  if (!isFinite(num)) {
    if (isNaN(num)) return 'Error';
    return num > 0 ? 'Infinity' : '-Infinity';
  }
  if (Math.abs(num) >= 1e15 || (Math.abs(num) < 1e-10 && num !== 0)) {
    return num.toExponential(6).replace(/\.?0+e/, 'e');
  }
  const rounded = parseFloat(num.toPrecision(12));
  const str = rounded.toString();
  if (str.includes('.')) {
    return rounded.toFixed(10).replace(/\.?0+$/, '');
  }
  return str;
}

export function evaluate(expression: string): string {
  let expr = expression;

  // Step 1: Replace display symbols with JS operators
  expr = expr.replace(/×/g, '*');
  expr = expr.replace(/÷/g, '/');
  expr = expr.replace(/−/g, '-');

  // Step 2: Protect scientific notation (e.g. 1e+5, 2e-3) with placeholder
  const sciNotationRegex = /(\d+\.?\d*)e([+-]\d+)/g;
  const sciPlaceholders: string[] = [];
  expr = expr.replace(sciNotationRegex, (_match, num, exp) => {
    const placeholder = `__SCI${sciPlaceholders.length}__`;
    sciPlaceholders.push(`${num}e${exp}`);
    return placeholder;
  });

  // Step 3: Replace Euler's number (standalone 'e' only)
  expr = expr.replace(/\be\b/g, `(${Math.E})`);

  // Step 4: Replace pi
  expr = expr.replace(/π/g, `(${Math.PI})`);

  // Step 5: Restore scientific notation
  expr = expr.replace(/__SCI(\d+)__/g, (_match, i) => sciPlaceholders[parseInt(i)]);

  // Step 6: Evaluate scientific functions (inside-out, nested-safe)
  let maxIterations = 50;
  while (maxIterations-- > 0) {
    let changed = false;

    // abs(...)
    const absMatch = expr.match(/abs\(([^()]+)\)/);
    if (absMatch) {
      const inner = safeEval(absMatch[1]);
      expr = expr.replace(absMatch[0], `${Math.abs(inner)}`);
      changed = true;
    }

    // sqrt(...)
    const sqrtMatch = expr.match(/sqrt\(([^()]+)\)/);
    if (sqrtMatch) {
      const inner = safeEval(sqrtMatch[1]);
      if (inner < 0) throw new Error('Invalid input for sqrt');
      expr = expr.replace(sqrtMatch[0], `${Math.sqrt(inner)}`);
      changed = true;
    }

    // sin(...)
    const sinMatch = expr.match(/sin\(([^()]+)\)/);
    if (sinMatch) {
      const inner = safeEval(sinMatch[1]);
      expr = expr.replace(sinMatch[0], `${clampResult(Math.sin(toRadians(inner)))}`);
      changed = true;
    }

    // cos(...)
    const cosMatch = expr.match(/cos\(([^()]+)\)/);
    if (cosMatch) {
      const inner = safeEval(cosMatch[1]);
      expr = expr.replace(cosMatch[0], `${clampResult(Math.cos(toRadians(inner)))}`);
      changed = true;
    }

    // tan(...)
    const tanMatch = expr.match(/tan\(([^()]+)\)/);
    if (tanMatch) {
      const inner = safeEval(tanMatch[1]);
      const r = Math.tan(toRadians(inner));
      if (Math.abs(r) > 1e15) throw new Error('Invalid input for tan');
      expr = expr.replace(tanMatch[0], `${clampResult(r)}`);
      changed = true;
    }

    // asin(...)
    const asinMatch = expr.match(/asin\(([^()]+)\)/);
    if (asinMatch) {
      const inner = safeEval(asinMatch[1]);
      if (inner < -1 || inner > 1) throw new Error('Invalid input for asin');
      expr = expr.replace(asinMatch[0], `${clampResult((Math.asin(inner) * 180) / Math.PI)}`);
      changed = true;
    }

    // acos(...)
    const acosMatch = expr.match(/acos\(([^()]+)\)/);
    if (acosMatch) {
      const inner = safeEval(acosMatch[1]);
      if (inner < -1 || inner > 1) throw new Error('Invalid input for acos');
      expr = expr.replace(acosMatch[0], `${clampResult((Math.acos(inner) * 180) / Math.PI)}`);
      changed = true;
    }

    // atan(...)
    const atanMatch = expr.match(/atan\(([^()]+)\)/);
    if (atanMatch) {
      const inner = safeEval(atanMatch[1]);
      expr = expr.replace(atanMatch[0], `${clampResult((Math.atan(inner) * 180) / Math.PI)}`);
      changed = true;
    }

    // log(...)
    const logMatch = expr.match(/log\(([^()]+)\)/);
    if (logMatch) {
      const inner = safeEval(logMatch[1]);
      if (inner <= 0) throw new Error('Invalid input for log');
      expr = expr.replace(logMatch[0], `${Math.log10(inner)}`);
      changed = true;
    }

    // ln(...)
    const lnMatch = expr.match(/ln\(([^()]+)\)/);
    if (lnMatch) {
      const inner = safeEval(lnMatch[1]);
      if (inner <= 0) throw new Error('Invalid input for ln');
      expr = expr.replace(lnMatch[0], `${Math.log(inner)}`);
      changed = true;
    }

    // fact(...)
    const factMatch = expr.match(/fact\(([^()]+)\)/);
    if (factMatch) {
      const inner = safeEval(factMatch[1]);
      expr = expr.replace(factMatch[0], `${factorial(inner)}`);
      changed = true;
    }

    if (!changed) break;
  }

  // Step 7: Power operator
  expr = expr.replace(/\^/g, '**');

  // Step 8: Percentage - replace N% with (N/100)
  expr = expr.replace(/(\d+\.?\d*)%/g, '($1/100)');

  // Step 9: Final evaluation
  const result = safeEval(expr);
  return formatNumber(result);
}
