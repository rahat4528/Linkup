const posts = [];

function createPost(authorId, authorName, { content, mediaUrl = null, tags = [] }) {
  if (!content || !content.trim()) throw new Error('Post content cannot be empty');
  const post = {
    id: `post_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    authorId,
    authorName,
    content: content.trim(),
    mediaUrl,
    tags,
    likes: new Set(),
    comments: [],
    createdAt: new Date().toISOString()
  };
  posts.unshift(post);
  return formatPost(post);
}

function toggleLike(postId, userId) {
  const post = posts.find(p => p.id === postId);
  if (!post) throw new Error('Post not found');
  if (post.likes.has(userId)) {
    post.likes.delete(userId);
  } else {
    post.likes.add(userId);
  }
  return { liked: post.likes.has(userId), likeCount: post.likes.size };
}

function addComment(postId, authorId, authorName, text) {
  const post = posts.find(p => p.id === postId);
  if (!post) throw new Error('Post not found');
  if (!text || !text.trim()) throw new Error('Comment text cannot be empty');
  const comment = {
    id: `comment_${Date.now()}`,
    authorId,
    authorName,
    text: text.trim(),
    createdAt: new Date().toISOString()
  };
  post.comments.push(comment);
  return comment;
}

function getFeed() {
  return posts.map(formatPost);
}

function formatPost(p) {
  return {
    id: p.id,
    authorId: p.authorId,
    authorName: p.authorName,
    content: p.content,
    mediaUrl: p.mediaUrl,
    tags: p.tags,
    likeCount: p.likes.size,
    comments: p.comments,
    createdAt: p.createdAt
  };
}

module.exports = { posts, createPost, toggleLike, addComment, getFeed };
