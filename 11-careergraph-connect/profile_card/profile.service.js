const profiles = new Map();

function getOrCreateProfile(userId, defaultName = 'Professional') {
  if (!profiles.has(userId)) {
    profiles.set(userId, {
      userId,
      headline: 'Software Professional & Builder',
      company: 'Independent Tech',
      location: 'San Francisco, CA',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
      about: 'Passionate about engineering distributed systems and AI applications.',
      skills: ['TypeScript', 'Node.js', 'System Architecture'],
      profileViews: 0,
      postImpressions: 0
    });
  }
  return profiles.get(userId);
}

function updateProfile(userId, updates) {
  const profile = getOrCreateProfile(userId);
  if (updates.headline !== undefined) profile.headline = updates.headline;
  if (updates.company !== undefined) profile.company = updates.company;
  if (updates.location !== undefined) profile.location = updates.location;
  if (updates.about !== undefined) profile.about = updates.about;
  if (updates.skills !== undefined && Array.isArray(updates.skills)) profile.skills = updates.skills;
  return profile;
}

function incrementViews(userId) {
  const profile = getOrCreateProfile(userId);
  profile.profileViews += 1;
  return profile.profileViews;
}

module.exports = { getOrCreateProfile, updateProfile, incrementViews };
