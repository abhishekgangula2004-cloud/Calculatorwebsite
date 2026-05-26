import { useEffect, useState } from 'react';

const buttons = [
  { label: 'C', action: 'clear' },
  { label: '⌫', action: 'delete' },
  { label: '%', action: 'percent' },
  { label: '÷', action: 'operator', value: '/' },
  { label: '7', action: 'digit', value: '7' },
  { label: '8', action: 'digit', value: '8' },
  { label: '9', action: 'digit', value: '9' },
  { label: '×', action: 'operator', value: '*' },
  { label: '4', action: 'digit', value: '4' },
  { label: '5', action: 'digit', value: '5' },
  { label: '6', action: 'digit', value: '6' },
  { label: '−', action: 'operator', value: '-' },
  { label: '1', action: 'digit', value: '1' },
  { label: '2', action: 'digit', value: '2' },
  { label: '3', action: 'digit', value: '3' },
  { label: '+', action: 'operator', value: '+' },
  { label: '0', action: 'digit', value: '0', wide: true },
  { label: '.', action: 'digit', value: '.' },
  { label: '=', action: 'calculate' }
];

function App() {
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState('');
  const [operator, setOperator] = useState(null);
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;
      if (key >= '0' && key <= '9') {
        event.preventDefault();
        appendDigit(key);
        return;
      }

      if (key === '.') {
        event.preventDefault();
        appendDigit(key);
        return;
      }

      if (['+', '-', '*', '/'].includes(key)) {
        event.preventDefault();
        chooseOperator(key);
        return;
      }

      if (key === 'Enter' || key === '=') {
        event.preventDefault();
        compute();
        return;
      }

      if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
        return;
      }

      if (key.toLowerCase() === 'c') {
        event.preventDefault();
        clearAll();
        return;
      }

      if (key === '%') {
        event.preventDefault();
        applyPercent();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentValue, operator, previousValue, shouldResetDisplay]);

  const updateDisplay = (value) => {
    setCurrentValue(value);
  };

  const appendDigit = (digit) => {
    if (shouldResetDisplay) {
      setCurrentValue('');
      setShouldResetDisplay(false);
    }

    setCurrentValue((previous) => {
      if (digit === '.' && previous.includes('.')) return previous;
      if (previous === '0' && digit !== '.') return digit;
      return previous === '0' && digit === '.' ? '0.' : previous + digit;
    });
  };

  const chooseOperator = (nextOperator) => {
    if (operator !== null && !shouldResetDisplay) {
      compute();
    }

    setOperator(nextOperator);
    setPreviousValue(currentValue);
    setShouldResetDisplay(true);
  };

  const compute = () => {
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    if (isNaN(prev) || isNaN(current) || operator === null) {
      return;
    }

    let result;
    switch (operator) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '*':
        result = prev * current;
        break;
      case '/':
        result = current === 0 ? 'Error' : prev / current;
        break;
      default:
        return;
    }

    setCurrentValue(String(result));
    setOperator(null);
    setPreviousValue('');
    setShouldResetDisplay(true);
  };

  const clearAll = () => {
    setCurrentValue('0');
    setPreviousValue('');
    setOperator(null);
    setShouldResetDisplay(false);
  };

  const deleteLast = () => {
    if (shouldResetDisplay) {
      clearAll();
      return;
    }
    setCurrentValue((prev) => {
      const next = prev.slice(0, -1);
      return next === '' ? '0' : next;
    });
  };

  const applyPercent = () => {
    const current = parseFloat(currentValue);
    if (isNaN(current)) return;
    setCurrentValue(String(current / 100));
  };

  const handleButtonClick = ({ action, value }) => {
    switch (action) {
      case 'digit':
        appendDigit(value);
        break;
      case 'operator':
        chooseOperator(value);
        break;
      case 'calculate':
        compute();
        break;
      case 'clear':
        clearAll();
        break;
      case 'delete':
        deleteLast();
        break;
      case 'percent':
        applyPercent();
        break;
      default:
        break;
    }
  };

  return (
    <main className="calculator">
      <div className="display">{currentValue}</div>
      <div className="button-grid">
        {buttons.map((button) => (
          <button
            key={button.label}
            type="button"
            className={`btn ${button.action === 'operator' ? 'btn-operator' : ''} ${button.action === 'calculate' ? 'btn-equals' : ''} ${button.action === 'clear' || button.action === 'delete' || button.action === 'percent' ? 'btn-secondary' : ''} ${button.wide ? 'wide' : ''}`}
            onClick={() => handleButtonClick(button)}
          >
            {button.label}
          </button>
        ))}
      </div>
    </main>
  );
}

export default App;
