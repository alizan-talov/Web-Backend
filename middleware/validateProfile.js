function validateProfile(req, res, next) {
  const { name, email, professionalTitle, biography, skills } = req.body;
  const errors = [];

  if (typeof name !== 'string' || name.trim().length === 0) {
    errors.push('name is required and must be a non-empty string');
  }

  if (typeof email !== 'string' || !email.includes('@')) {
    errors.push('email is required and must be a valid email address');
  }

  if (typeof professionalTitle !== 'string' || professionalTitle.trim().length === 0) {
    errors.push('professionalTitle is required and must be a non-empty string');
  }

  if (typeof biography !== 'string' || biography.trim().length === 0) {
    errors.push('biography is required and must be a non-empty string');
  }

  if (skills !== undefined && (!Array.isArray(skills) || skills.some((s) => typeof s !== 'string'))) {
    errors.push('skills must be an array of strings');
  }

  if (errors.length > 0) {
    const err = new Error('Validation failed');
    err.status = 400;
    err.details = errors;
    return next(err);
  }

  return next();
}

module.exports = validateProfile;