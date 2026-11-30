const test = require('node:test');
const assert = require('node:assert/strict');

const { registerUser, loginUser } = require('../auth_session/auth.service');
const { getOrCreateProfile, updateProfile, incrementViews } = require('../profile_card/profile.service');
const { createPost, toggleLike, addComment, getFeed } = require('../feed_composer/feed.service');
const { sendConnectionRequest, acceptConnection, getConnectedUserIds, getRecentTopics } = require('../network_sidebar/network.service');

test('CareerGraph Connect Platform Test Suite', async (t) => {
  let user1, user2;

  await t.test('Step 1: User Auth & Profile Experience Graph', () => {
    user1 = registerUser({ name: 'Alex Developer', email: 'alex@career.com', password: 'securePass123' });
    user2 = registerUser({ name: 'Sarah Recruiter', email: 'sarah@talent.com', password: 'talentPass456' });

    assert.equal(user1.name, 'Alex Developer');
    assert.equal(user2.name, 'Sarah Recruiter');

    const auth = loginUser({ email: 'alex@career.com', password: 'securePass123' });
    assert.ok(auth.token);

    // Update profile headline and skills
    const profile = updateProfile(user1.id, {
      headline: 'Principal Distributed Systems Architect',
      company: 'Cloud Scale Inc.',
      skills: ['Go', 'TypeScript', 'Kubernetes']
    });
    assert.equal(profile.headline, 'Principal Distributed Systems Architect');
    assert.equal(profile.skills.length, 3);

    // Profile view metric tracking
    incrementViews(user1.id);
    const viewCount = incrementViews(user1.id);
    assert.equal(viewCount, 2);
  });

  await t.test('Step 2 & 3: Feed Composer, Chronological Feed, Reactions & Comments', () => {
    const post = createPost(user1.id, user1.name, {
      content: 'Excited to announce our new distributed event streaming architecture!',
      tags: ['#DistributedSystems', '#Cloud']
    });
    assert.ok(post.id.startsWith('post_'));
    assert.equal(post.likeCount, 0);

    // Sarah likes the post
    const likeResult = toggleLike(post.id, user2.id);
    assert.equal(likeResult.liked, true);
    assert.equal(likeResult.likeCount, 1);

    // Sarah comments on the post
    const comment = addComment(post.id, user2.id, user2.name, 'Impressive work Alex! Would love to chat.');
    assert.equal(comment.authorName, 'Sarah Recruiter');

    // Feed check
    const feed = getFeed();
    assert.ok(feed.length >= 1);
    assert.equal(feed[0].likeCount, 1);
    assert.equal(feed[0].comments.length, 1);
  });

  await t.test('Step 4: Network Sidebar, Connection Requests, and Topics', () => {
    // Sarah sends connection request to Alex
    const request = sendConnectionRequest(user2.id, user1.id);
    assert.equal(request.status, 'PENDING');

    // Alex accepts connection
    const accepted = acceptConnection(request.id, user1.id);
    assert.equal(accepted.status, 'CONNECTED');

    // Verify 1st-degree connection graph
    const alexConns = getConnectedUserIds(user1.id);
    assert.ok(alexConns.includes(user2.id));

    // Trending topics check
    const topics = getRecentTopics();
    assert.ok(topics.includes('#DistributedSystems'));
  });
});
