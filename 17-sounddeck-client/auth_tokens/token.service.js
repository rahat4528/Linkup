function issueOAuthToken(userId, scopes = ['user-read-private', 'playlist-read-collaborative']) {
  const token = {
    accessToken: `snd_tok_${Buffer.from(`${userId}:${Date.now()}`).toString('base64')}`,
    tokenType: 'Bearer',
    expiresIn: 3600,
    scopes,
    issuedAt: new Date().toISOString()
  };
  return token;
}

function parseToken(bearerString) {
  if (!bearerString || !bearerString.startsWith('Bearer ')) return null;
  const raw = bearerString.split(' ')[1];
  if (!raw.startsWith('snd_tok_')) return null;
  return { valid: true };
}

module.exports = { issueOAuthToken, parseToken };
