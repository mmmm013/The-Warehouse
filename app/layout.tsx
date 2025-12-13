import type { Metadata } from "next";
import "./globals.css";
import Link from 'next/link';

export const metadata: Metadata = {
  title: "G Putnam Music",
  description: "Soundtrack Your Passion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#FFFBF0] text-[#3F2C22] antialiased">
        
        {/* GLOBAL NAVIGATION (PERMANENT) */}
        <nav className="fixed top-0 w-full bg-[#FFFBF0]/90 backdrop-blur-md z-50 border-b border-[#D9531E]/10">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="text-2xl font-black text-[#3F2C22] tracking-tighter">
              G Putnam Music
            </Link>

            {/* The Full Menu */}
            <div className="hidden md:flex items-center gap-8 font-bold text-sm tracking-widest text-[#3F2C22]/80 uppercase">
              <Link href="/" className="hover:text-[#D9531E] transition-colors">Home</Link>
              <Link href="/library" className="hover:text-[#D9531E] transition-colors">My Library</Link>
              <Link href="/ur-u" className="hover:text-[#D9531E] transition-colors">UR-U</Link>
              <Link href="/ur-story" className="hover:text-[#D9531E] transition-colors">UR Story</Link>
              <Link href="/love" className="hover:text-[#D9531E] transition-colors flex items-center gap-1">
                <span className="text-red-500">❤️</span> Love
              </Link>
              <Link href="/download" className="hover:text-[#D9531E] transition-colors">Download</Link>
              <Link href="/ships" className="hover:text-[#D9531E] transition-colors">Ships</Link>
              <Link href="/share" className="bg-[#D9531E] text-white px-6 py-2 rounded-full hover:bg-[#B84012] transition-colors">
                Share
              </Link>
            </div>
          </div>
        </nav>

        {/* PAGE CONTENT */}
        {children}

      </body>
    </html>
  );
}
