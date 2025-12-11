'use client';

import { USERS, STREAMS } from '@/mocks/data';
import { useParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Send, User } from 'lucide-react';

export default function ChannelPage() {
  const params = useParams();
  const channelId = params.channelId as string;

  // Mock finding user/stream
  const streamer = USERS.find((u) => u.id === channelId) || USERS[0];
  const stream = STREAMS.find((s) => s.user.id === channelId) || { ...STREAMS[0], user: streamer, title: 'Offline or Unknown Stream' };

  const [chatMessage, setChatMessage] = useState('');
  const [chats, setChats] = useState<{ user: string; text: string; color: string }[]>([
    { user: 'Viewer1', text: 'Hello!', color: 'text-blue-400' },
    { user: 'Viewer2', text: 'Wow!', color: 'text-green-400' },
  ]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    setChats([...chats, { user: 'Me', text: chatMessage, color: 'text-white' }]);
    setChatMessage('');
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Main Content (Player) */}
      <div className="flex-1 flex flex-col bg-zinc-950 overflow-y-auto">
        <div className="w-full aspect-video bg-black flex items-center justify-center relative group">
           <div className="text-zinc-500 font-bold text-2xl">
              VIDEO PLAYER PLACEHOLDER
           </div>
           {/* Mock Controls Overlay */}
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
               <div className="w-full h-1 bg-zinc-700 rounded-full mb-4">
                    <div className="w-1/3 h-full bg-green-500 rounded-full"></div>
               </div>
               <div className="flex justify-between text-white">
                  <span>LIVE</span>
                  <span>1080p</span>
               </div>
           </div>
        </div>

        <div className="p-4 md:p-6">
            <h1 className="text-2xl font-bold mb-2 text-zinc-100">{stream.title}</h1>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-zinc-800">
                    <img src={streamer.avatar} alt={streamer.name} />
                </div>
                <div>
                   <p className="font-semibold text-zinc-200">{streamer.name}</p>
                   <p className="text-sm text-zinc-500">{stream.category}</p>
                </div>
                <button className="ml-auto px-4 py-2 bg-green-500 hover:bg-green-600 text-black font-bold rounded-lg transition-colors">
                    Follow
                </button>
            </div>
        </div>

        {/* Mock Description */}
        <div className="p-4 md:p-6 pt-0 text-zinc-400 text-sm max-w-4xl">
           <div className="bg-zinc-900 p-4 rounded-xl">
               <p>Welcome to the official stream of {streamer.name}!</p>
               <p className="mt-2">Schedule: Mon-Fri 8PM KST.</p>
           </div>
        </div>
      </div>

      {/* Chat Sidebar (Right) */}
      <div className="w-80 bg-zinc-900 border-l border-zinc-700 flex flex-col hidden lg:flex">
         <div className="p-3 border-b border-zinc-700 font-semibold text-center bg-zinc-900">
            Live Chat
         </div>
         <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-sm scrollbar-thin scrollbar-thumb-zinc-700">
             {chats.map((chat, i) => (
                 <div key={i} className="break-words">
                     <span className={`font-bold mr-2 ${chat.color}`}>{chat.user}:</span>
                     <span className="text-zinc-300">{chat.text}</span>
                 </div>
             ))}
         </div>
         <div className="p-4 border-t border-zinc-700 bg-zinc-900">
             <form onSubmit={handleSendChat} className="flex gap-2">
                 <input
                   type="text"
                   value={chatMessage}
                   onChange={(e) => setChatMessage(e.target.value)}
                   className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                   placeholder="Send a message..."
                 />
                 <button type="submit" className="p-2 bg-green-500 text-black rounded-lg hover:bg-green-600 transition-colors">
                    <Send className="w-4 h-4" />
                 </button>
             </form>
         </div>
      </div>
    </div>
  );
}
