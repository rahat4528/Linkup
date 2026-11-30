const accounts = [];

function createAccount({ email, subscriptionPlan = 'PREMIUM' }) {
  const account = {
    id: `acc_${Date.now()}`,
    email,
    subscriptionPlan,
    profiles: [
      { id: `prof_1`, name: 'Primary', avatar: 'avatar_red.png', isKids: false, maturityLimit: 'NC-17' },
      { id: `prof_2`, name: 'Junior', avatar: 'avatar_blue.png', isKids: true, maturityLimit: 'PG' }
    ]
  };
  accounts.push(account);
  return account;
}

function selectProfile(accountId, profileId) {
  const account = accounts.find(a => a.id === accountId);
  if (!account) throw new Error('Account not found');
  const profile = account.profiles.find(p => p.id === profileId);
  if (!profile) throw new Error('Profile not found');
  return profile;
}

module.exports = { accounts, createAccount, selectProfile };
