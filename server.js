const express = require('express');
const path = require('path');
const { validateInputs, calculateBmi } = require('./utils/bmi');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function renderPage({ weight = '', height = '', result = null, error = null } = {}) {
  const resultHtml = result
    ? `
      <div class="result-card ${result.statusClass}">
        <p class="bmi-value">Your BMI: <strong>${result.value}</strong></p>
        <p class="bmi-category">Category: <strong>${result.category}</strong></p>
      </div>
    `
    : '';

  const errorHtml = error
    ? `<div class="error-box" role="alert">${error}</div>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <main class="container">
    <h1>BMI Calculator</h1>
    <p class="subtitle">Enter your weight and height to calculate your Body Mass Index.</p>

    <form id="bmi-form" action="/calculate-bmi" method="POST" novalidate>
      <div class="form-group">
        <label for="weight">Weight (kg)</label>
        <input
          type="number"
          id="weight"
          name="weight"
          step="any"
          min="0.01"
          placeholder="e.g. 70"
          value="${weight}"
          required
        />
      </div>

      <div class="form-group">
        <label for="height">Height (m)</label>
        <input
          type="number"
          id="height"
          name="height"
          step="any"
          min="0.01"
          placeholder="e.g. 1.75"
          value="${height}"
          required
        />
      </div>

      <button type="submit">Calculate BMI</button>
    </form>

    <div id="client-error" class="error-box hidden" role="alert"></div>
    ${errorHtml}
    ${resultHtml}
  </main>

  <script>
    const form = document.getElementById('bmi-form');
    const clientError = document.getElementById('client-error');

    form.addEventListener('submit', (event) => {
      const weight = Number(document.getElementById('weight').value);
      const height = Number(document.getElementById('height').value);

      if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        event.preventDefault();
        clientError.textContent = 'Please enter positive numbers greater than 0 for both weight and height.';
        clientError.classList.remove('hidden');
      } else {
        clientError.classList.add('hidden');
      }
    });
  </script>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
  const { weight: rawWeight, height: rawHeight } = req.body;
  const validation = validateInputs(rawWeight, rawHeight);

  if (!validation.valid) {
    return res.status(400).send(
      renderPage({
        weight: rawWeight || '',
        height: rawHeight || '',
        error: validation.error,
      })
    );
  }

  const result = calculateBmi(validation.weight, validation.height);
  return res.send(
    renderPage({
      weight: rawWeight,
      height: rawHeight,
      result,
    })
  );
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});