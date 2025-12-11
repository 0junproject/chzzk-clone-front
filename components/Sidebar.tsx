'use client';

import { USERS } from '@/mocks/data';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="fixed top-16 left-0 bottom-0 w-64 bg-zinc-900 border-r border-zinc-700 overflow-y-auto hidden md:block text-zinc-300">
      <div className="p-4">
        <h2 className="text-xs font-semibold text-zinc-500 uppercase mb-3">Following</h2>
        <div className="space-y-1">
            {/* Mock Following list */}
            {USERS.map((user) => (
               <Link 
                key={user.id} 
                href={`/live/${user.id}`}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 transition-colors"
               >
                 <div className="w-8 h-8 rounded-full overflow-hidden bg-zinc-800">
                    <img src={user.avatar} alt={user.name} />
                 </div>
                 <div className="overflow-hidden">
                    <p className="text-sm font-medium truncate text-zinc-200">{user.name}</p>
                    <p className="text-xs text-zinc-500 truncate">Just Chatting</p>
                 </div>
               </Link> 
            ))}
        </div>

         <h2 className="text-xs font-semibold text-zinc-500 uppercase mb-3 mt-6">Recommended</h2>
         <div className="space-y-1">
            {USERS.slice(0, 3).map((user) => (
                <Link 
                 key={user.id} 
                 href={`/live/${user.id}`}
                 className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 transition-colors opacity-75"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-zinc-800">
                     <img src={user.avatar} alt={user.name} />
                  </div>
                   <div className="overflow-hidden">
                    <p className="text-sm font-medium truncate text-zinc-200">{user.name}</p>
                 </div>
                </Link>
            ))}
         </div>
      </div>
    </aside>
  );
}
