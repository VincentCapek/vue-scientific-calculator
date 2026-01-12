import { ref, computed } from 'vue';
import { evaluate, CalculatorError, type AngleMode } from '../lib/evaluator';

const MAX_DISPLAY_LENGTH = 16;

export function useCalculator() {
  // State
  const currentExpression = ref('');
  const currentValue = ref('0');
  const lastAnswer = ref(0);
  const angleMode = ref<AngleMode>('DEG');
  const shiftEnabled = ref(false);
  const error = ref<string | null>(null);

  // Computed
  const displayValue = computed(() => {
    if (error.value) {
      return 'Error';
    }
    return currentValue.value;
  });

  const displayExpression = computed(() => {
    if (currentExpression.value.length > MAX_DISPLAY_LENGTH * 2) {
      return '...' + currentExpression.value.slice(-(MAX_DISPLAY_LENGTH * 2 - 3));
    }
    return currentExpression.value;
  });

  // Format number for display
  function formatNumber(num: number): string {
    if (!isFinite(num)) {
      return 'Error';
    }

    const str = num.toString();
    if (str.length <= MAX_DISPLAY_LENGTH) {
      return str;
    }

    // Use scientific notation for very long numbers
    if (Math.abs(num) < 1e-6 || Math.abs(num) >= 1e10) {
      return num.toExponential(8);
    }

    // Round to fit display
    return num.toPrecision(10);
  }

  // Actions
  function clear() {
    currentExpression.value = '';
    currentValue.value = '0';
    error.value = null;
  }

  function del() {
    if (error.value) {
      error.value = null;
      return;
    }

    if (currentExpression.value.length > 0) {
      // Try to delete a whole function name or token intelligently
      const expr = currentExpression.value;

      // Check if ends with a function name
      const funcPattern = /(sin|cos|tan|sinh|cosh|tanh|asin|acos|atan|asinh|acosh|atanh|abs|sqrt|square|exp|ln|log10|pow10|fact)\($/.test(expr);

      if (funcPattern) {
        // Remove the whole function name including (
        currentExpression.value = expr.replace(/(sin|cos|tan|sinh|cosh|tanh|asin|acos|atan|asinh|acosh|atanh|abs|sqrt|square|exp|ln|log10|pow10|fact)\($/, '');
      } else {
        // Just remove last character
        currentExpression.value = expr.slice(0, -1);
      }

      currentValue.value = currentExpression.value || '0';
    }
  }

  function toggleMode() {
    angleMode.value = angleMode.value === 'DEG' ? 'RAD' : 'DEG';
  }

  function toggleShift() {
    shiftEnabled.value = !shiftEnabled.value;
  }

  function insertConstant(constant: string) {
    if (error.value) {
      clear();
    }

    currentExpression.value += constant;
    currentValue.value = currentExpression.value;
    error.value = null;
  }

  function insertOperator(op: string) {
    if (error.value) {
      clear();
    }

    // Don't allow starting with binary operators (except minus)
    if (currentExpression.value === '' && op !== '-') {
      return;
    }

    currentExpression.value += op;
    currentValue.value = currentExpression.value;
    error.value = null;
  }

  function insertDigit(digit: string) {
    if (error.value) {
      clear();
    }

    currentExpression.value += digit;
    currentValue.value = currentExpression.value;
    error.value = null;
  }

  function insertFunction(func: string) {
    if (error.value) {
      clear();
    }

    currentExpression.value += func + '(';
    currentValue.value = currentExpression.value;
    error.value = null;
  }

  function insertParenthesis(paren: '(' | ')') {
    if (error.value) {
      clear();
    }

    currentExpression.value += paren;
    currentValue.value = currentExpression.value;
    error.value = null;
  }

  function insertAns() {
    if (error.value) {
      clear();
    }

    currentExpression.value += lastAnswer.value.toString();
    currentValue.value = currentExpression.value;
    error.value = null;
  }

  function insertRandom() {
    if (error.value) {
      clear();
    }

    const randomValue = Math.random();
    currentExpression.value += randomValue.toFixed(10);
    currentValue.value = currentExpression.value;
    error.value = null;
  }

  function evaluateExpression() {
    if (currentExpression.value === '') {
      return;
    }

    try {
      const result = evaluate(currentExpression.value, angleMode.value);
      lastAnswer.value = result;
      currentValue.value = formatNumber(result);
      currentExpression.value = '';
      error.value = null;
    } catch (err) {
      if (err instanceof CalculatorError) {
        error.value = err.message;
      } else {
        error.value = 'Error';
      }
      currentValue.value = 'Error';
    }
  }

  function pressKey(key: string) {
    // Turn off shift after any action (except SHIFT itself)
    const wasShift = shiftEnabled.value;
    if (key !== 'SHIFT') {
      shiftEnabled.value = false;
    }

    switch (key) {
      case 'AC':
        clear();
        break;
      case 'DEL':
        del();
        break;
      case 'MODE':
        toggleMode();
        break;
      case 'SHIFT':
        toggleShift();
        break;
      case '=':
        evaluateExpression();
        break;
      case 'ANS':
        insertAns();
        break;
      case 'RAN#':
        insertRandom();
        break;
      case '(':
      case ')':
        insertParenthesis(key);
        break;
      case '+':
      case '−':
      case '×':
      case '÷':
      case '^':
      case '%':
        insertOperator(key);
        break;
      case 'π':
      case 'e':
        insertConstant(key);
        break;

      // Numbers and decimal
      case '0':
      case '1':
      case '2':
      case '3':
      case '4':
      case '5':
      case '6':
      case '7':
      case '8':
      case '9':
      case '.':
        insertDigit(key);
        break;

      // Functions (considering SHIFT state)
      case 'sin':
        insertFunction(wasShift ? 'asin' : 'sin');
        break;
      case 'cos':
        insertFunction(wasShift ? 'acos' : 'cos');
        break;
      case 'tan':
        insertFunction(wasShift ? 'atan' : 'tan');
        break;
      case 'sinh':
        insertFunction(wasShift ? 'asinh' : 'sinh');
        break;
      case 'cosh':
        insertFunction(wasShift ? 'acosh' : 'cosh');
        break;
      case 'tanh':
        insertFunction(wasShift ? 'atanh' : 'tanh');
        break;
      case '|x|':
        insertFunction('abs');
        break;
      case 'x!':
        insertFunction('fact');
        break;
      case 'x²':
        insertFunction(wasShift ? 'sqrt' : 'square');
        break;
      case '10^x':
        insertFunction(wasShift ? 'log10' : 'pow10');
        break;
      case 'e^x':
        insertFunction(wasShift ? 'ln' : 'exp');
        break;
    }
  }

  return {
    // State
    currentExpression,
    currentValue,
    lastAnswer,
    angleMode,
    shiftEnabled,
    error,

    // Computed
    displayValue,
    displayExpression,

    // Actions
    clear,
    del,
    toggleMode,
    toggleShift,
    pressKey,
    evaluateExpression,
  };
}
