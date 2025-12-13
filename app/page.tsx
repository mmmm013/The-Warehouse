import { Search, Play, Heart, Music, Mic2, Radio } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen pt-20">
      
      {/* HERO SECTION */}
      <section className="pt-20 pb-20 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-[#D9531E] mb-6 tracking-tight drop-shadow-sm leading-tight">
          SOUNDTRACK YOUR PASSION.
        </h1>
        <p className="text-[#3F2C22]/70 mb-10 font-medium text-lg max-w-2xl mx-auto">
          Discover exclusive, compassionately-curated music & video for mobile.
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto relative group">
          <input 
            type="text" 
            placeholder="Search by mood, feeling, or lyrics..." 
            className="w-full py-4 px-8 rounded-full border-2 border-[#D9531E] text-lg bg-white focus:outline-none focus:ring-4 focus:ring-[#D9531E]/20 transition-all shadow-sm group-hover:shadow-lg placeholder:text-gray-400"
          />
          <button className="absolute right-2 top-2 bg-[#D9531E] text-white px-8 py-2 rounded-full font-bold hover:bg-[#B84012] transition-all flex items-center gap-2">
            SEARCH
          </button>
        </div>
      </section>

      {/* LISTEN NOW SECTION */}
      <section className="py-24 bg-white rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border-t border-[#D9531E]/10">
        <div className="max-w-6xl mx-auto px-6">
          
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-extrabold text-[#3F2C22] flex items-center gap-3">
              <Radio className="text-[#D9531E]" /> LISTEN NOW
            </h2>
            <button className="text-[#D9531E] font-bold hover:underline text-sm uppercase tracking-wider">View All Library</button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group cursor-pointer">
              <div className="bg-[#FFFBF0] rounded-2xl aspect-square mb-4 relative overflow-hidden shadow-sm group-hover:shadow-xl transition-all border border-[#D9531E]/10">
                <div className="w-full h-full flex items-center justify-center text-[#D9531E]/20 group-hover:scale-105 transition-transform duration-500">
                  <Music size={80} />
                </div>
              </div>
              <h3 className="font-bold text-lg text-[#3F2C22] group-hover:text-[#D9531E] transition-colors">Fresh Drops 2025</h3>
              <p className="text-sm text-gray-500">Curated by G. Putnam</p>
            </div>

            {/* Card 2 */}
            <div className="group cursor-pointer">
              <div className="bg-[#FFFBF0] rounded-2xl aspect-square mb-4 relative overflow-hidden shadow-sm group-hover:shadow-xl transition-all border border-[#D9531E]/10">
                <div className="w-full h-full flex items-center justify-center text-[#D9531E]/20 group-hover:scale-105 transition-transform duration-500">
                  <Heart size={80} />
                </div>
              </div>
              <h3 className="font-bold text-lg text-[#3F2C22] group-hover:text-[#D9531E] transition-colors">Emotional Soundscapes</h3>
              <p className="text-sm text-gray-500">For deep focus & feeling</p>
            </div>

            {/* Card 3 */}
            <div className="group cursor-pointer">
              <div className="bg-[#FFFBF0] rounded-2xl aspect-square mb-4 relative overflow-hidden shadow-sm group-hover:shadow-xl transition-all border border-[#D9531E]/10">
                <div className="w-full h-full flex items-center justify-center text-[#D9531E]/20 group-hover:scale-105 transition-transform duration-500">
                  <Mic2 size={80} />
                </div>
              </div>
              <h3 className="font-bold text-lg text-[#3F2C22] group-hover:text-[#D9531E] transition-colors">Artist Spotlight</h3>
              <p className="text-sm text-gray-500">Upcoming talent</p>
            </div>
          </div>
        </div>
      </section>
      
       {/* FOOTER */}
      <footer className="bg-[#3F2C22] text-white/60 py-12 text-center border-t border-white/10 mt-auto">
        <p className="mb-2 font-bold text-white">G Putnam Music</p>
        <p className="text-xs">© 2025 All Rights Reserved.</p>
      </footer>
    </main>
  );
}
