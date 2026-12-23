const profileModel = require('../models/profileModel');

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

function getAllProfiles(req, res) {
  const profiles = profileModel.findAll();
  res.status(200).json({ data: profiles });
}

function getProfileById(req, res, next) {
  const id = parseId(req.params.id);
  if (!id) {
    const err = new Error('Invalid profile ID');
    err.status = 400;
    return next(err);
  }

  const profile = profileModel.findById(id);
  if (!profile) {
    const err = new Error('Profile not found');
    err.status = 404;
    return next(err);
  }

  return res.status(200).json({ data: profile });
}

function createProfile(req, res, next) {
  try {
    const created = profileModel.create(req.body);
    return res.status(201).json({ data: created });
  } catch (error) {
    return next(error);
  }
}

function updateProfile(req, res, next) {
  const id = parseId(req.params.id);
  if (!id) {
    const err = new Error('Invalid profile ID');
    err.status = 400;
    return next(err);
  }

  const updated = profileModel.update(id, req.body);
  if (!updated) {
    const err = new Error('Profile not found');
    err.status = 404;
    return next(err);
  }

  return res.status(200).json({ data: updated });
}

function deleteProfile(req, res, next) {
  const id = parseId(req.params.id);
  if (!id) {
    const err = new Error('Invalid profile ID');
    err.status = 400;
    return next(err);
  }

  const deleted = profileModel.remove(id);
  if (!deleted) {
    const err = new Error('Profile not found');
    err.status = 404;
    return next(err);
  }

  return res.status(200).json({ message: 'Profile deleted successfully' });
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};