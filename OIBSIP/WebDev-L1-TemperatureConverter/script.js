const input = document.getElementById('value');
const unitSelect = document.getElementById('unit');
const errorEl = document.getElementById('error');
const resultEl = document.getElementById('result');

const ABSOLUTE_ZERO_C = -273.15;

function toCelsius(value, unit) {
  if (unit === 'F') return (value - 32) * 5 / 9;
  if (unit === 'K') return value - 273.15;
  return value;
}

function showError(message) {
  errorEl.textContent = message;
  input.classList.add('invalid');
  resultEl.innerHTML = '';
}

function convert() {
  errorEl.textContent = '';
  input.classList.remove('invalid');

  const raw = input.value.trim();
  // Accept only plain numbers like 12, -4.5, .5
  if (raw === '' || !/^-?\d*\.?\d+$/.test(raw)) {
    showError('Please enter a valid number, for example 25 or -4.5.');
    return;
  }

  const value = parseFloat(raw);
  const unit = unitSelect.value;
  const celsius = toCelsius(value, unit);

  if (celsius < ABSOLUTE_ZERO_C) {
    showError('That is below absolute zero (-273.15 °C, -459.67 °F, 0 K). Nothing can be colder.');
    return;
  }

  const fahrenheit = celsius * 9 / 5 + 32;
  const kelvin = celsius + 273.15;

  resultEl.innerHTML = `
    <dl>
      <dt>Celsius</dt><dd>${celsius.toFixed(2)} °C</dd>
      <dt>Fahrenheit</dt><dd>${fahrenheit.toFixed(2)} °F</dd>
      <dt>Kelvin</dt><dd>${kelvin.toFixed(2)} K</dd>
    </dl>`;
}

document.getElementById('convert').addEventListener('click', convert);
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') convert(); });
