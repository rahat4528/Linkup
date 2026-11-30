const connections = []; // [{ fromUserId, toUserId, status: 'PENDING' | 'CONNECTED' }]

function sendConnectionRequest(fromUserId, toUserId) {
  if (fromUserId === toUserId) throw new Error('Cannot connect with yourself');
  const existing = connections.find(c => 
    (c.fromUserId === fromUserId && c.toUserId === toUserId) ||
    (c.fromUserId === toUserId && c.toUserId === fromUserId)
  );
  if (existing) {
    throw new Error(`Connection request already exists in state: ${existing.status}`);
  }
  const req = {
    id: `conn_${Date.now()}`,
    fromUserId,
    toUserId,
    status: 'PENDING',
    createdAt: new Date().toISOString()
  };
  connections.push(req);
  return req;
}

function acceptConnection(requestId, userId) {
  const req = connections.find(c => c.id === requestId && c.toUserId === userId);
  if (!req) throw new Error('Connection request not found or not addressed to you');
  req.status = 'CONNECTED';
  req.updatedAt = new Date().toISOString();
  return req;
}

function getConnectedUserIds(userId) {
  return connections
    .filter(c => c.status === 'CONNECTED' && (c.fromUserId === userId || c.toUserId === userId))
    .map(c => c.fromUserId === userId ? c.toUserId : c.fromUserId);
}

function getRecentTopics() {
  return ['#DistributedSystems', '#Nextjs15', '#AIEngineering', '#CloudArchitecture', '#Startups'];
}

module.exports = {
  connections,
  sendConnectionRequest,
  acceptConnection,
  getConnectedUserIds,
  getRecentTopics
};
