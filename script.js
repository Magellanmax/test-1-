const display = document.getElementById('display');
const history = document.getElementById('history');
const keys = document.querySelector('.keys');

let current = '0';
let previous = null;
let operator = null;
let resetOnNumber = false;

const formatNumber = (value) => {
  const number = Number(value);
  if (!Number.isFinite(number)) return 'Ошибка';

  return new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 10,
  }).format(number);
};

const updateDisplay = () => {
  display.textContent = formatNumber(current);
  history.textContent = previous !== null && operator ? `${formatNumber(previous)} ${operator}` : '';
};

const calculate = () => {
  if (previous === null || operator === null) return;

  const a = Number(previous);
  const b = Number(current);
  let result;

  switch (operator) {
    case '+':
      result = a + b;
      break;
    case '-':
      result = a - b;
      break;
    case '*':
      result = a * b;
      break;
    case '/':
      result = b === 0 ? NaN : a / b;
      break;
    default:
      return;
  }

  current = Number.isFinite(result) ? String(result) : 'NaN';
  previous = null;
  operator = null;
  resetOnNumber = true;
};

const addNumber = (digit) => {
  if (resetOnNumber) {
    current = '0';
    resetOnNumber = false;
  }

  current = current === '0' ? digit : current + digit;
};

const addDecimal = () => {
  if (resetOnNumber) {
    current = '0';
    resetOnNumber = false;
  }

  if (!current.includes('.')) {
    current += '.';
  }
};

const setOperator = (nextOperator) => {
  if (operator && !resetOnNumber) {
    calculate();
  }

  previous = current;
  operator = nextOperator;
  resetOnNumber = true;
};

const actions = {
  clear: () => {
    current = '0';
    previous = null;
    operator = null;
    resetOnNumber = false;
  },
  sign: () => {
    if (current !== '0') {
      current = String(Number(current) * -1);
    }
  },
  percent: () => {
    current = String(Number(current) / 100);
  },
  equals: () => calculate(),
};

keys.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  button.classList.add('active');
  setTimeout(() => button.classList.remove('active'), 120);

  const { action, value } = button.dataset;

  if (action === 'number') addNumber(value);
  if (action === 'decimal') addDecimal();
  if (action === 'operator') setOperator(value);
  if (actions[action]) actions[action]();

  updateDisplay();
});

updateDisplay();
