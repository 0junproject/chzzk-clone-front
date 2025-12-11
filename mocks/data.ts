export const USERS = [
  { id: 'user1', name: 'Gamst', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Gamst' },
  { id: 'user2', name: 'Faker', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Faker' },
  { id: 'user3', name: 'ChimChakMan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chim' },
  { id: 'user4', name: 'Woowakgood', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wak' },
];

export const STREAMS = [
  {
    id: 's1',
    user: USERS[0],
    title: 'Playing League of Legends Ranked',
    thumbnail: 'https://picsum.photos/seed/lol/400/225',
    viewers: 15430,
    category: 'League of Legends',
    isLive: true,
  },
  {
    id: 's2',
    user: USERS[1],
    title: 'T1 Faker - Solo Rank',
    thumbnail: 'https://picsum.photos/seed/faker/400/225',
    viewers: 45000,
    category: 'League of Legends',
    isLive: true,
  },
  {
    id: 's3',
    user: USERS[2],
    title: 'Just Chatting with Guests',
    thumbnail: 'https://picsum.photos/seed/chim/400/225',
    viewers: 8900,
    category: 'Talk',
    isLive: true,
  },
  {
    id: 's4',
    user: USERS[3],
    title: 'VR Chat Adventure',
    thumbnail: 'https://picsum.photos/seed/wak/400/225',
    viewers: 21000,
    category: 'VRChat',
    isLive: true,
  },
  // Add more dummies
  { id: 's5', user: USERS[0], title: 'Replay: Yesterday Stream', thumbnail: 'https://picsum.photos/seed/5/400/225', viewers: 0, category: 'Rerun', isLive: false },
  { id: 's6', user: USERS[1], title: 'Worlds Practice', thumbnail: 'https://picsum.photos/seed/6/400/225', viewers: 1200, category: 'League of Legends', isLive: true },
];

export const CATEGORIES = ['All', 'League of Legends', 'Talk', 'Minecraft', 'VRChat', 'PUBG'];
