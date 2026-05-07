const form = document.getElementById('calcForm');
const resultEl = document.getElementById('result');
const errorEl = document.getElementById('error');

function showResult(text) {
  resultEl.textContent = text;
  resultEl.classList.remove('hidden');
  errorEl.classList.add('hidden');
}

function showError(text) {
  errorEl.textContent = text;
  errorEl.classList.remove('hidden');
  resultEl.classList.add('hidden');
}

function calculate(a, b, op) {
  switch (op) {
    case 'add': return a + b;
    case 'sub': return a - b;
    case 'mul': return a * b;
    case 'div':
      if (b === 0) throw new Error('Nulliga jagamine on võimatu!');
      return a / b;
    default:
      throw new Error('Tundmatu tehe');
  }
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const op = document.getElementById('operation').value;

  if (isNaN(num1) || isNaN(num2)) {
    showError('Palun sisesta mõlemasse väljasse korrektne arv.');
    return;
  }

  try {
    const result = calculate(num1, num2, op);
    const opSymbols = { add: '+', sub: '−', mul: '×', div: '÷' };
    const rounded = parseFloat(result.toFixed(10));
    showResult(`${num1} ${opSymbols[op]} ${num2} = ${rounded}`);
  } catch (err) {
    showError(err.message);
  }
});
