'use client';

import Link from 'next/link';
import { Search, Menu, User, LogOut } from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';

export default function Navbar() {
  const { isLoggedIn, user, login, logout } = useUserStore();

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-zinc-900 border-b border-zinc-700 flex items-center px-4 z-50 text-white">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-zinc-800 rounded-full">
          <Menu className="w-6 h-6" />
        </button>
        <Link href="/" className="text-xl font-bold text-green-400">
          Chzzk Clone
        </Link>
      </div>

      <div className="flex-1 max-w-xl mx-auto px-4">
        <div className="relative">
          <input
            type="text"
            placeholder="검색"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-full py-2 px-10 text-sm focus:outline-none focus:border-green-500 transition-colors"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {isLoggedIn && user ? (
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{user.name}</span>
            <button
              onClick={logout}
              className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400 hover:text-white"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-zinc-700 overflow-hidden">
                <img src={user.avatar} alt={user.name} />
            </div>
          </div>
        ) : (
          <button
            onClick={() => login()}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-md text-sm font-medium transition-colors"
          >
            로그인
          </button>
        )}
      </div>
    </nav>
  );
}
