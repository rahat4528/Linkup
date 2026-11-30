const crypto = require('crypto');
const users = [];

function registerUser({ name, email, password }) {
  if (!name || !email || !password) throw new Error('Name, email, and password required');
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email already registered');
  }
  const user = {
    id: `usr_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    name,
    email: email.toLowerCase(),
    passwordHash: crypto.createHash('sha256').update(password).digest('hex'),
    createdAt: new Date().toISOString()
  };
  users.push(user);
  return { id: user.id, name: user.name, email: user.email };
}

function loginUser({ email, password }) {
  const hash = crypto.createHash('sha256').update(password).digest('hex');
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === hash);
  if (!user) throw new Error('Invalid email or password');
  const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString('base64');
  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

module.exports = { users, registerUser, loginUser };
