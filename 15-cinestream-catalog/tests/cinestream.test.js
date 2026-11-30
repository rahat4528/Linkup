const test = require('node:test');
const assert = require('node:assert/strict');

const { createAccount, selectProfile } = require('../auth_profiles/profile.service');
const { getCatalogRows } = require('../catalog_rows/catalog.service');
const { searchTitles } = require('../search_filter/filter.service');
const { openPlaybackModal, updatePlaybackPosition } = require('../video_modal/modal.service');

test('CineStream Movie Catalog Test Suite', async (t) => {
  let account, adultProfile, kidsProfile;

  await t.test('Step 1: Auth & Multi-Profile Gate with Kids Filtering', () => {
    account = createAccount({ email: 'streamer@cine.com' });
    assert.equal(account.profiles.length, 2);

    adultProfile = selectProfile(account.id, 'prof_1');
    assert.equal(adultProfile.isKids, false);
    assert.equal(adultProfile.maturityLimit, 'NC-17');

    kidsProfile = selectProfile(account.id, 'prof_2');
    assert.equal(kidsProfile.isKids, true);
    assert.equal(kidsProfile.maturityLimit, 'PG');
  });

  await t.test('Step 2: Genre-Categorized Browse Rows & Hero Banner', () => {
    // Adult sees all movies including R rated
    const adultRows = getCatalogRows(adultProfile.maturityLimit);
    assert.ok(adultRows.featuredHero);
    const actionRow = adultRows.rows.find(r => r.name === 'Action & Sci-Fi');
    assert.ok(actionRow.items.some(m => m.rating === 'R'));

    // Kids profile only sees PG rated movies
    const kidsRows = getCatalogRows(kidsProfile.maturityLimit);
    const kidsActionRow = kidsRows.rows.find(r => r.name === 'Action & Sci-Fi');
    assert.equal(kidsActionRow.items.length, 0); // R and PG-13 excluded
    const kidsFamilyRow = kidsRows.rows.find(r => r.name === 'Family & Kids');
    assert.equal(kidsFamilyRow.items.length, 1);
  });

  await t.test('Step 3: Instant Live Title Search with Maturity Limits', () => {
    const adultSearchResults = searchTitles('Cyberpunk', adultProfile.maturityLimit);
    assert.equal(adultSearchResults.length, 1);
    assert.equal(adultSearchResults[0].title, 'Cyberpunk Odyssey');

    // Kids search for R-rated title yields 0
    const kidsSearchResults = searchTitles('Cyberpunk', kidsProfile.maturityLimit);
    assert.equal(kidsSearchResults.length, 0);
  });

  await t.test('Step 4: Title Modal Preview & Video Playback Checkpoints', () => {
    const modal = openPlaybackModal(adultProfile.id, 'mov_01');
    assert.equal(modal.title, 'Cyberpunk Odyssey');
    assert.equal(modal.currentTimeSec, 0);
    assert.equal(modal.isPlaying, true);

    // User watches 120 seconds into the film
    const updated = updatePlaybackPosition(adultProfile.id, 'mov_01', 120);
    assert.equal(updated.currentTimeSec, 120);
  });
});
