function validateInputs(rawWeight, rawHeight) {
  if (
    rawWeight === undefined ||
    rawHeight === undefined ||
    String(rawWeight).trim() === '' ||
    String(rawHeight).trim() === ''
  ) {
    return { valid: false, error: 'Both weight and height are required.' };
  }

  const weight = Number(rawWeight);
  const height = Number(rawHeight);

  if (!Number.isFinite(weight) || !Number.isFinite(height)) {
    return { valid: false, error: 'Weight and height must be valid numbers.' };
  }

  if (weight <= 0 || height <= 0) {
    return { valid: false, error: 'Weight and height must be greater than 0.' };
  }

  return { valid: true, weight, height };
}

function calculateBmi(weight, height) {
  const bmi = weight / (height * height);
  let category;
  let statusClass;

  if (bmi < 18.5) {
    category = 'Underweight';
    statusClass = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal weight';
    statusClass = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    statusClass = 'overweight';
  } else {
    category = 'Obese';
    statusClass = 'obese';
  }

  return {
    value: Number(bmi.toFixed(2)),
    category,
    statusClass,
  };
}

module.exports = { validateInputs, calculateBmi };