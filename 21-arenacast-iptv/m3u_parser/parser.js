function parseM3U(m3uContent) {
  const lines = m3uContent.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const channels = [];
  let currentMeta = null;

  for (const line of lines) {
    if (line.startsWith('#EXTINF:')) {
      const groupMatch = line.match(/group-title="([^"]*)"/);
      const logoMatch = line.match(/tvg-logo="([^"]*)"/);
      const nameParts = line.split(',');
      currentMeta = {
        name: nameParts[nameParts.length - 1].trim(),
        category: groupMatch ? groupMatch[1] : 'Uncategorized',
        logo: logoMatch ? logoMatch[1] : null
      };
    } else if (!line.startsWith('#') && currentMeta) {
      channels.push({
        id: `chn_${channels.length + 1}`,
        ...currentMeta,
        streamUrl: line,
        status: 'UNKNOWN'
      });
      currentMeta = null;
    }
  }
  return channels;
}

module.exports = { parseM3U };
