/**
 * Minimalist Animated Calculator
 */

(function () {
  'use strict';

  // State
  let currentOperand = '0';
  let previousOperand = '';
  let operation = null;
  let shouldResetDisplay = false;
  let history = [];

  // DOM Elements
  const currentDisplay = document.getElementById('currentDisplay');
  const expressionDisplay = document.getElementById('expressionDisplay');
  const keypad = document.getElementById('keypad');
  const clearBtn = document.getElementById('clearBtn');
  const themeToggle = document.getElementById('themeToggle');
  const historyToggle = document.getElementById('historyToggle');
  const historyDrawer = document.getElementById('historyDrawer');
  const historyList = document.getElementById('historyList');
  const clearHistoryBtn = document.getElementById('clearHistoryBtn');
  const copyBtn = document.getElementById('copyBtn');
  const toast = document.getElementById('toast');

  // Operators map
  const OP_SYMBOLS = {
    add: '+',
    subtract: '−',
    multiply: '×',
    divide: '÷'
  };

  const OP_SIGNS = {
    '+': 'add',
    '-': 'subtract',
    '−': 'subtract',
    '*': 'multiply',
    '×': 'multiply',
    'x': 'multiply',
    '/': 'divide',
    '÷': 'divide'
  };

  // Initialize
  function init() {
    loadTheme();
    if (themeToggle) {
      themeToggle.addEventListener('click', toggleTheme);
    }
    if (keypad && currentDisplay) {
      loadHistory();
      attachCalculatorEventListeners();
      updateDisplay();
    }
  }

  // Event Listeners
  function attachCalculatorEventListeners() {
    // Keypad clicks
    keypad.addEventListener('click', handleKeyClick);

    // Keyboard support
    window.addEventListener('keydown', handleKeyboardInput);

    // History drawer toggle
    if (historyToggle && historyDrawer) {
      historyToggle.addEventListener('click', toggleHistoryDrawer);
    }

    // Clear history
    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener('click', clearHistory);
    }

    // Copy result
    if (copyBtn) {
      copyBtn.addEventListener('click', copyCurrentResult);
    }

    // Close drawer when clicking outside container or pressing Escape
    document.addEventListener('click', (e) => {
      if (
        historyDrawer &&
        historyDrawer.classList.contains('is-open') &&
        !historyDrawer.contains(e.target) &&
        historyToggle &&
        !historyToggle.contains(e.target)
      ) {
        closeHistoryDrawer();
      }
    });
  }

  // Handle Button Clicks
  function handleKeyClick(e) {
    const key = e.target.closest('.key');
    if (!key) return;

    // Trigger visual ripple / press
    key.classList.add('is-pressed');
    setTimeout(() => key.classList.remove('is-pressed'), 140);

    const { number, action } = key.dataset;

    if (number !== undefined) {
      appendNumber(number);
      animateNumberPop();
      return;
    }

    if (action) {
      handleAction(action, key);
    }
  }

  // Actions Router
  function handleAction(action, keyElement) {
    switch (action) {
      case 'decimal':
        appendDecimal();
        animateNumberPop();
        break;
      case 'all-clear':
        clearAll();
        break;
      case 'toggle-sign':
        toggleSign();
        animateNumberPop();
        break;
      case 'percent':
        applyPercentage();
        animateNumberPop();
        break;
      case 'backspace':
        deleteLastDigit();
        animateNumberPop();
        break;
      case 'add':
      case 'subtract':
      case 'multiply':
      case 'divide':
        chooseOperation(action);
        break;
      case 'calculate':
        compute(true);
        break;
      default:
        break;
    }
  }

  // Append Number
  function appendNumber(num) {
    if (shouldResetDisplay) {
      currentOperand = '';
      shouldResetDisplay = false;
    }

    if (currentOperand === '0') {
      currentOperand = num;
    } else {
      if (currentOperand.length >= 15) return; // Prevent excessive length
      currentOperand += num;
    }

    clearBtn.textContent = 'C';
    updateDisplay();
  }

  // Append Decimal Point
  function appendDecimal() {
    if (shouldResetDisplay) {
      currentOperand = '0';
      shouldResetDisplay = false;
    }

    if (!currentOperand.includes('.')) {
      currentOperand += '.';
      clearBtn.textContent = 'C';
      updateDisplay();
    }
  }

  // Toggle Plus / Minus
  function toggleSign() {
    if (currentOperand === '0' || currentOperand === 'Error') return;

    if (currentOperand.startsWith('-')) {
      currentOperand = currentOperand.slice(1);
    } else {
      currentOperand = '-' + currentOperand;
    }
    updateDisplay();
  }

  // Apply Percentage
  function applyPercentage() {
    if (currentOperand === 'Error') return;

    const val = parseFloat(currentOperand);
    if (isNaN(val)) return;

    // If an operation is already set (e.g., 200 + 10%)
    if (previousOperand && operation) {
      const prev = parseFloat(previousOperand);
      if (!isNaN(prev)) {
        if (operation === 'add' || operation === 'subtract') {
          currentOperand = formatMathResult((prev * val) / 100);
        } else {
          currentOperand = formatMathResult(val / 100);
        }
        updateDisplay();
        return;
      }
    }

    currentOperand = formatMathResult(val / 100);
    updateDisplay();
  }

  // Delete Last Digit
  function deleteLastDigit() {
    if (shouldResetDisplay || currentOperand === 'Error') {
      currentOperand = '0';
      shouldResetDisplay = false;
      updateDisplay();
      return;
    }

    if (currentOperand.length > 1) {
      currentOperand = currentOperand.slice(0, -1);
      if (currentOperand === '-') currentOperand = '0';
    } else {
      currentOperand = '0';
    }

    if (currentOperand === '0' && !previousOperand) {
      clearBtn.textContent = 'AC';
    }
    updateDisplay();
  }

  // Select Operation (+, -, *, /)
  function chooseOperation(op) {
    if (currentOperand === 'Error') return;

    // If user presses another operator when already set, just update operator
    if (previousOperand !== '' && !shouldResetDisplay) {
      compute(false);
    }

    operation = op;
    previousOperand = currentOperand;
    shouldResetDisplay = true;

    highlightActiveOperator();
    updateDisplay();
  }

  // Execute Math Computation
  function compute(isFinal = false) {
    if (operation === null || previousOperand === '' || currentOperand === 'Error') {
      return;
    }

    const prev = parseFloat(previousOperand);
    const curr = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(curr)) return;

    let result;
    switch (operation) {
      case 'add':
        result = prev + curr;
        break;
      case 'subtract':
        result = prev - curr;
        break;
      case 'multiply':
        result = prev * curr;
        break;
      case 'divide':
        if (curr === 0) {
          handleDivisionByZero();
          return;
        }
        result = prev / curr;
        break;
      default:
        return;
    }

    const formattedResult = formatMathResult(result);
    const exprText = `${formatNumberWithCommas(previousOperand)} ${OP_SYMBOLS[operation]} ${formatNumberWithCommas(currentOperand)}`;

    if (isFinal) {
      addHistoryRecord(exprText, formattedResult);
      expressionDisplay.textContent = `${exprText} =`;
      operation = null;
      previousOperand = '';
      clearActiveOperator();
      animateResultPulse();
    } else {
      previousOperand = formattedResult;
    }

    currentOperand = formattedResult;
    shouldResetDisplay = true;
    clearBtn.textContent = 'AC';
    updateDisplay();
  }

  // Handle Division by Zero
  function handleDivisionByZero() {
    currentOperand = 'Cannot divide by 0';
    operation = null;
    previousOperand = '';
    clearActiveOperator();
    shouldResetDisplay = true;
    updateDisplay();

    // Subtle shake animation
    currentDisplay.style.animation = 'none';
    currentDisplay.offsetHeight; // force reflow
    currentDisplay.style.animation = 'popNumber 0.25s ease';
  }

  // Precision / Float formatting
  function formatMathResult(num) {
    if (typeof num === 'string') num = parseFloat(num);
    if (!isFinite(num)) return 'Error';

    // Round floating point inaccuracies (up to 10 decimal places)
    const rounded = Math.round((num + Number.EPSILON) * 1e10) / 1e10;
    return rounded.toString();
  }

  // Clear All
  function clearAll() {
    currentOperand = '0';
    previousOperand = '';
    operation = null;
    shouldResetDisplay = false;
    clearBtn.textContent = 'AC';
    expressionDisplay.innerHTML = '&nbsp;';
    clearActiveOperator();
    updateDisplay();
  }

  // Update Display & Font Size
  function updateDisplay() {
    if (currentOperand === 'Cannot divide by 0' || currentOperand === 'Error') {
      currentDisplay.textContent = currentOperand;
      currentDisplay.style.fontSize = '1.35rem';
      return;
    }

    // Format number with commas for integer part
    const formatted = formatNumberWithCommas(currentOperand);
    currentDisplay.textContent = formatted;

    // Adjust font size dynamically based on length
    adjustFontSize(formatted.length);

    // Expression line
    if (operation !== null && previousOperand !== '') {
      expressionDisplay.textContent = `${formatNumberWithCommas(previousOperand)} ${OP_SYMBOLS[operation]}`;
    } else if (!expressionDisplay.textContent.includes('=')) {
      expressionDisplay.innerHTML = '&nbsp;';
    }
  }

  function adjustFontSize(charCount) {
    if (charCount > 13) {
      currentDisplay.style.fontSize = '1.65rem';
    } else if (charCount > 9) {
      currentDisplay.style.fontSize = '2.1rem';
    } else {
      currentDisplay.style.fontSize = '2.75rem';
    }
  }

  // Number formatting with thousands separator
  function formatNumberWithCommas(numStr) {
    if (!numStr) return '0';
    const parts = numStr.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  // Animations
  function animateNumberPop() {
    currentDisplay.classList.remove('num-pop');
    void currentDisplay.offsetWidth; // Trigger reflow
    currentDisplay.classList.add('num-pop');
  }

  function animateResultPulse() {
    currentDisplay.classList.remove('result-calculated');
    void currentDisplay.offsetWidth; // Trigger reflow
    currentDisplay.classList.add('result-calculated');
  }

  function highlightActiveOperator() {
    clearActiveOperator();
    if (!operation) return;
    const opBtn = keypad.querySelector(`.key-operator[data-action="${operation}"]`);
    if (opBtn) opBtn.classList.add('is-active');
  }

  function clearActiveOperator() {
    keypad.querySelectorAll('.key-operator').forEach((btn) => btn.classList.remove('is-active'));
  }

  // Keyboard Navigation
  function handleKeyboardInput(e) {
    // Digits
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      triggerKeyVisual(`[data-number="${e.key}"]`);
      appendNumber(e.key);
      animateNumberPop();
      return;
    }

    // Decimal
    if (e.key === '.' || e.key === ',') {
      e.preventDefault();
      triggerKeyVisual('[data-action="decimal"]');
      appendDecimal();
      animateNumberPop();
      return;
    }

    // Operators
    if (OP_SIGNS[e.key]) {
      e.preventDefault();
      const actionName = OP_SIGNS[e.key];
      triggerKeyVisual(`[data-action="${actionName}"]`);
      chooseOperation(actionName);
      return;
    }

    // Calculate (Enter or =)
    if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      triggerKeyVisual('[data-action="calculate"]');
      compute(true);
      return;
    }

    // Backspace
    if (e.key === 'Backspace') {
      e.preventDefault();
      triggerKeyVisual('[data-action="backspace"]');
      deleteLastDigit();
      animateNumberPop();
      return;
    }

    // Clear (Escape or c / C)
    if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
      e.preventDefault();
      triggerKeyVisual('[data-action="all-clear"]');
      clearAll();
      return;
    }

    // Percentage (%)
    if (e.key === '%') {
      e.preventDefault();
      triggerKeyVisual('[data-action="percent"]');
      applyPercentage();
      animateNumberPop();
      return;
    }
  }

  function triggerKeyVisual(selector) {
    const btn = keypad.querySelector(selector);
    if (btn) {
      btn.classList.add('is-pressed');
      setTimeout(() => btn.classList.remove('is-pressed'), 120);
    }
  }

  // Theme Management
  function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', newTheme);
    try {
      localStorage.setItem('calc-theme', newTheme);
    } catch (_) {}
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem('calc-theme');
      if (saved) {
        document.body.setAttribute('data-theme', saved);
      }
    } catch (_) {}
  }

  // History Drawer
  function toggleHistoryDrawer() {
    const isOpen = historyDrawer.classList.contains('is-open');
    if (isOpen) {
      closeHistoryDrawer();
    } else {
      openHistoryDrawer();
    }
  }

  function openHistoryDrawer() {
    historyDrawer.classList.add('is-open');
    historyDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeHistoryDrawer() {
    historyDrawer.classList.remove('is-open');
    historyDrawer.setAttribute('aria-hidden', 'true');
  }

  function addHistoryRecord(expression, result) {
    const record = { expression, result, id: Date.now() };
    history.unshift(record);
    if (history.length > 20) history.pop();
    saveHistory();
    renderHistory();
  }

  function renderHistory() {
    if (history.length === 0) {
      historyList.innerHTML = '<div class="history-empty">No calculations yet</div>';
      return;
    }

    historyList.innerHTML = '';
    history.forEach((item) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'history-item';
      itemEl.tabIndex = 0;
      itemEl.setAttribute('role', 'button');
      itemEl.setAttribute('aria-label', `Restore ${item.expression} = ${item.result}`);
      itemEl.innerHTML = `
        <span class="hist-expr">${item.expression} =</span>
        <span class="hist-res">${formatNumberWithCommas(item.result)}</span>
      `;

      itemEl.addEventListener('click', () => {
        currentOperand = item.result;
        operation = null;
        previousOperand = '';
        expressionDisplay.textContent = `${item.expression} =`;
        shouldResetDisplay = true;
        clearBtn.textContent = 'AC';
        clearActiveOperator();
        updateDisplay();
        animateResultPulse();
        closeHistoryDrawer();
      });

      historyList.appendChild(itemEl);
    });
  }

  function clearHistory() {
    history = [];
    saveHistory();
    renderHistory();
  }

  function saveHistory() {
    try {
      localStorage.setItem('calc-history', JSON.stringify(history));
    } catch (_) {}
  }

  function loadHistory() {
    try {
      const saved = localStorage.getItem('calc-history');
      if (saved) {
        history = JSON.parse(saved);
        renderHistory();
      }
    } catch (_) {}
  }

  // Copy to Clipboard
  function copyCurrentResult() {
    const val = currentOperand;
    if (!navigator.clipboard || !val || val === 'Error') return;

    navigator.clipboard.writeText(val).then(() => {
      showToast('Copied ' + val + ' to clipboard');
    }).catch(() => {
      showToast('Copied to clipboard');
    });
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2000);
  }

  // Run initial setup
  init();
})();
