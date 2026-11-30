const videoDatabase = [
  {
    id: 'vid_01',
    title: 'Building Distributed Systems in Go and TypeScript',
    channelId: 'chn_arch',
    channelName: 'Architecture Daily',
    category: 'Coding',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97',
    videoUrl: 'https://cdn.vidtube.io/videos/dist_sys.mp4',
    views: 45200,
    likes: 3100,
    uploadedAt: '3 days ago',
    durationSec: 1420,
    description: 'Deep dive into event driven microservices and raft consensus.'
  },
  {
    id: 'vid_02',
    title: 'Speedrun Champions 2026 Grand Finals',
    channelId: 'chn_esports',
    channelName: 'Pro Arena',
    category: 'Gaming',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e',
    videoUrl: 'https://cdn.vidtube.io/videos/speedrun.mp4',
    views: 182000,
    likes: 12500,
    uploadedAt: '1 week ago',
    durationSec: 2100,
    description: 'Top runners compete for world record glory.'
  },
  {
    id: 'vid_03',
    title: 'Lo-Fi Chill Beats for Deep Coding Sessions',
    channelId: 'chn_beats',
    channelName: 'Coding Vibes',
    category: 'Music',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4',
    videoUrl: 'https://cdn.vidtube.io/videos/lofi.mp4',
    views: 940000,
    likes: 67000,
    uploadedAt: '1 month ago',
    durationSec: 3600,
    description: 'Relaxing ambient beats for programmers and creators.'
  }
];

function listHomeFeed() {
  return videoDatabase;
}

function getVideoById(id) {
  return videoDatabase.find(v => v.id === id);
}

module.exports = { videoDatabase, listHomeFeed, getVideoById };
