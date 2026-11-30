const crypto = require('crypto');

const servers = [];

const MEMBER_ROLES = {
  ADMIN: 'ADMIN',
  MODERATOR: 'MODERATOR',
  GUEST: 'GUEST'
};

const CHANNEL_TYPES = {
  TEXT: 'TEXT',
  AUDIO: 'AUDIO',
  VIDEO: 'VIDEO'
};

function createServer(ownerId, { name, iconUrl = null }) {
  if (!name || !name.trim()) throw new Error('Server name is required');
  const server = {
    id: `srv_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    name: name.trim(),
    iconUrl,
    inviteCode: crypto.randomBytes(4).toString('hex'),
    ownerId,
    members: [{
      userId: ownerId,
      role: MEMBER_ROLES.ADMIN,
      joinedAt: new Date().toISOString()
    }],
    channels: [
      { id: `chn_gen_txt_${Date.now()}`, name: 'general', type: CHANNEL_TYPES.TEXT },
      { id: `chn_gen_aud_${Date.now()}`, name: 'General Voice', type: CHANNEL_TYPES.AUDIO }
    ],
    createdAt: new Date().toISOString()
  };
  servers.push(server);
  return server;
}

function joinServerByInvite(inviteCode, userId) {
  const server = servers.find(s => s.inviteCode === inviteCode);
  if (!server) throw new Error('Invalid invite code');
  const existing = server.members.find(m => m.userId === userId);
  if (!existing) {
    server.members.push({
      userId,
      role: MEMBER_ROLES.GUEST,
      joinedAt: new Date().toISOString()
    });
  }
  return server;
}

function updateMemberRole(serverId, operatorId, targetUserId, newRole) {
  const server = servers.find(s => s.id === serverId);
  if (!server) throw new Error('Server not found');
  const op = server.members.find(m => m.userId === operatorId);
  if (!op || op.role !== MEMBER_ROLES.ADMIN) {
    throw new Error('Forbidden: Only server Admins can manage roles');
  }
  const target = server.members.find(m => m.userId === targetUserId);
  if (!target) throw new Error('Target member not found');
  target.role = newRole;
  return target;
}

function addChannel(serverId, operatorId, { name, type = CHANNEL_TYPES.TEXT }) {
  const server = servers.find(s => s.id === serverId);
  if (!server) throw new Error('Server not found');
  const op = server.members.find(m => m.userId === operatorId);
  if (!op || (op.role !== MEMBER_ROLES.ADMIN && op.role !== MEMBER_ROLES.MODERATOR)) {
    throw new Error('Forbidden: Only Admins or Moderators can create channels');
  }
  const channel = {
    id: `chn_${Date.now()}_${Math.floor(Math.random() * 100)}`,
    name: name.toLowerCase().replace(/\s+/g, '-'),
    type,
    createdAt: new Date().toISOString()
  };
  server.channels.push(channel);
  return channel;
}

module.exports = {
  servers,
  MEMBER_ROLES,
  CHANNEL_TYPES,
  createServer,
  joinServerByInvite,
  updateMemberRole,
  addChannel
};
