import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/lib/providers';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';

export const metadata: Metadata = {
  title: 'Chzzk Clone',
  description: 'Clone of Chzzk frontend',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark">
      <body className="bg-zinc-950 text-zinc-100 min-h-screen">
        <Providers>
            <Navbar />
            <div className="pt-16 md:pl-64 min-h-screen">
                <Sidebar />
                <main className="min-h-[calc(100vh-64px)]">
                    {children}
                </main>
            </div>
        </Providers>
      </body>
    </html>
  );
}
