const { episodes } = require('../episode_publisher/publisher.service');
const subscriptions = new Map(); // listenerId -> Set<showId>

function subscribe(listenerId, showId) {
  if (!subscriptions.has(listenerId)) subscriptions.set(listenerId, new Set());
  subscriptions.get(listenerId).add(showId);
  return Array.from(subscriptions.get(listenerId));
}

function getListenerFeed(listenerId) {
  const subs = subscriptions.get(listenerId) || new Set();
  return episodes.filter(e => subs.has(e.showId));
}

module.exports = { subscribe, getListenerFeed };
