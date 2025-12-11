'use client';

import { STREAMS, CATEGORIES } from '@/mocks/data';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="p-6">
      {/* Category Tags */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {CATEGORIES.map((cat) => (
            <button key={cat} className="px-4 py-2 bg-zinc-800 rounded-full text-sm font-medium hover:bg-zinc-700 whitespace-nowrap transition-colors">
                {cat}
            </button>
        ))}
      </div>

      {/* Live Stream Grid */}
      <h2 className="text-xl font-bold mb-4">Live Now</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {STREAMS.map((stream) => (
            <Link href={`/live/${stream.user.id}`} key={stream.id} className="group">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-800 mb-3">
                    <img src={stream.thumbnail} alt={stream.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                    {stream.isLive && (
                        <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-md">LIVE</span>
                    )}
                    <span className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-1.5 py-0.5 rounded">
                        {stream.viewers.toLocaleString()} views
                    </span>
                </div>
                <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-800 flex-shrink-0">
                        <img src={stream.user.avatar} alt={stream.user.name} />
                    </div>
                    <div className="overflow-hidden">
                        <h3 className="font-semibold text-base leading-snug truncate group-hover:text-green-400 transition-colors">
                            {stream.title}
                        </h3>
                        <p className="text-sm text-zinc-400 truncate">{stream.user.name}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">{stream.category}</p>
                    </div>
                </div>
            </Link>
        ))}
      </div>
    </div>
  );
}
