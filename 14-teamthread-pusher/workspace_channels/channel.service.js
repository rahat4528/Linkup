const channels = [
  { id: 'chn_general', name: 'general', isPrivate: false, topic: 'Company-wide updates and watercooler' },
  { id: 'chn_engineering', name: 'engineering', isPrivate: false, topic: 'Tech architecture and PR reviews' },
  { id: 'chn_leadership', name: 'leadership', isPrivate: true, topic: 'Executive strategy' }
];

function listChannels(userId, userRole = 'MEMBER') {
  return channels.filter(c => !c.isPrivate || userRole === 'ADMIN');
}

function createChannel({ name, isPrivate = false, topic = '' }) {
  if (!name) throw new Error('Channel name is required');
  const channel = {
    id: `chn_${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
    name: name.toLowerCase(),
    isPrivate,
    topic,
    createdAt: new Date().toISOString()
  };
  channels.push(channel);
  return channel;
}

module.exports = { channels, listChannels, createChannel };
