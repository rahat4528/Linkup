const APP_ROUTES = {
  HOME: '/',
  SERVERS: '/servers/:serverId',
  CHANNELS: '/servers/:serverId/channels/:channelId',
  CONVERSATIONS: '/servers/:serverId/conversations/:memberId',
  INVITE: '/invite/:inviteCode'
};

function resolveRoute(pattern, params = {}) {
  let route = pattern;
  for (const [key, value] of Object.entries(params)) {
    route = route.replace(`:${key}`, value);
  }
  return route;
}

module.exports = { APP_ROUTES, resolveRoute };
