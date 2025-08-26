// Calculator Logic (no eval)
(() => {
  const outputEl = document.getElementById('output');
  const historyEl = document.getElementById('history');
  const keysEl = document.getElementById('keys');

  let current = '0';
  let previous = null;
  let operator = null;
  let overwrite = false;

  function updateDisplay() {
    outputEl.textContent = current;
    const hist = previous !== null && operator ? `${format(previous)} ${operator}` : '';
    historyEl.textContent = hist;
  }

  function format(n) {
    const s = String(n);
    if (!isFinite(Number(n))) return '∞';
    if (s.includes('e')) return s;
    const [int, dec] = s.split('.');
    const intFmt = Number(int).toLocaleString('en-IN');
    return dec ? `${intFmt}.${dec}` : intFmt;
  }

  function inputDigit(d) {
    if (overwrite) {
      current = d;
      overwrite = false;
      updateDisplay();
      return;
    }
    if (current === '0') current = d;
    else current += d;
    updateDisplay();
  }

  function inputDecimal() {
    if (overwrite) {
      current = '0.';
      overwrite = false;
      updateDisplay();
      return;
    }
    if (!current.includes('.')) current += '.';
    updateDisplay();
  }

  function clearAll() {
    current = '0';
    previous = null;
    operator = null;
    overwrite = false;
    updateDisplay();
  }

  function backspace() {
    if (overwrite) {
      current = '0';
      overwrite = false;
    } else if (current.length > 1) {
      current = current.slice(0, -1);
    } else {
      current = '0';
    }
    updateDisplay();
  }

  function toggleSign() {
    if (current === '0') return;
    if (current.startsWith('-')) current = current.slice(1);
    else current = '-' + current;
    updateDisplay();
  }

  function percent() {
    const num = Number(current);
    current = String(trimFloat(num / 100));
    updateDisplay();
  }

  function chooseOperator(op) {
    if (operator && !overwrite) {
      // Chain operations
      compute();
    }
    previous = Number(current);
    operator = op;
    overwrite = true;
    updateDisplay();
  }

  function compute() {
    if (operator === null || previous === null) return;
    const a = previous;
    const b = Number(current);

    let res;
    switch (operator) {
      case '+': res = a + b; break;
      case '−': res = a - b; break;
      case '×': res = a * b; break;
      case '÷':
        if (b === 0) {
          current = 'Cannot divide by 0';
          previous = null;
          operator = null;
          overwrite = true;
          updateDisplay();
          return;
        }
        res = a / b;
        break;
      default: return;
    }
    current = String(trimFloat(res));
    previous = null;
    operator = null;
    overwrite = true;
    updateDisplay();
  }

  function trimFloat(n) {
    // Limit precision to avoid floating point noise
    return parseFloat(Number(n).toPrecision(12));
  }

  // Click handlers
  keysEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'digit') inputDigit(btn.dataset.digit);
    else if (action === 'decimal') inputDecimal();
    else if (action === 'clear') clearAll();
    else if (action === 'percent') percent();
    else if (action === 'sign') toggleSign();
    else if (action === 'operator') chooseOperator(btn.dataset.operator);
    else if (action === 'equals') compute();
  });

  // Keyboard support
  window.addEventListener('keydown', (e) => {
    const { key } = e;
    if (/\d/.test(key)) { inputDigit(key); return; }
    if (key === '.' ) { inputDecimal(); return; }
    if (key === 'Enter' || key === '=') { e.preventDefault(); compute(); return; }
    if (key === 'Backspace') { backspace(); return; }
    if (key === 'Escape') { clearAll(); return; }
    if (key === '+' || key === '-') { chooseOperator(key === '+' ? '+' : '−'); return; }
    if (key === '*' || key.toLowerCase() === 'x') { chooseOperator('×'); return; }
    if (key === '/') { chooseOperator('÷'); return; }
    if (key === '%') { percent(); return; }
  });

  updateDisplay();
})();
