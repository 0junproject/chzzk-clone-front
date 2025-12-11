import { create } from 'zustand';

interface UserState {
  isLoggedIn: boolean;
  user: { name: string; avatar: string } | null;
  login: () => Promise<void>;
  logout: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  isLoggedIn: false,
  user: null,
  login: async () => {
    // Simulate async login
    await new Promise((resolve) => setTimeout(resolve, 800));
    set({
      isLoggedIn: true,
      user: { name: 'MyUser', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MyUser' },
    });
  },
  logout: () => {
    set({ isLoggedIn: false, user: null });
  },
}));
