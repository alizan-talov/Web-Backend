let profiles = [
  {
    id: 1,
    name: 'Ruslan S.',
    email: 'Serpentus@example.com',
    professionalTitle: 'Deadlock Feeder',
    biography: 'Professional feeding opposite team with souls',
    skills: ['inting', 'feed', 'trolling']
  }
];

let nextId = 2;

function findAll() {
  return profiles;
}

function findById(id) {
  return profiles.find((profile) => profile.id === id) || null;
}

function create(data) {
  const newProfile = {
    id: nextId++,
    name: data.name.trim(),
    email: data.email.trim(),
    professionalTitle: data.professionalTitle.trim(),
    biography: data.biography.trim(),
    skills: Array.isArray(data.skills) ? data.skills : []
  };
  profiles.push(newProfile);
  return newProfile;
}

function update(id, data) {
  const index = profiles.findIndex((profile) => profile.id === id);
  if (index === -1) {
    return null;
  }

  profiles[index] = {
    ...profiles[index],
    name: data.name.trim(),
    email: data.email.trim(),
    professionalTitle: data.professionalTitle.trim(),
    biography: data.biography.trim(),
    skills: Array.isArray(data.skills) ? data.skills : profiles[index].skills
  };

  return profiles[index];
}

function remove(id) {
  const index = profiles.findIndex((profile) => profile.id === id);
  if (index === -1) {
    return false;
  }
  profiles.splice(index, 1);
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};