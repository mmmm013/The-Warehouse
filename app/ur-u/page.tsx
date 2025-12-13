import { Play, BookOpen, Star, ArrowRight, CheckCircle } from 'lucide-react';

export default function UrUniversity() {
  return (
    <main className="min-h-screen bg-[#FFFBF0] pt-20">
      
      {/* 1. AMBER HERO HEADER */}
      <section className="bg-[#D9531E] text-[#FFFBF0] py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/2">
            <div className="inline-block bg-black/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest mb-6 uppercase">
              Official Education Portal
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
              UR-U
              <br/>
              <span className="opacity-50">ACADEMY</span>
            </h1>
            <p className="text-xl font-medium opacity-90 max-w-md">
              Master the business of music. Compassionate strategies for growth, licensing, and legacy.
            </p>
          </div>
          
          {/* Hero Card */}
          <div className="md:w-1/2 bg-white text-[#3F2C22] p-8 rounded-[2rem] shadow-2xl relative">
            <div className="absolute -top-4 -right-4 bg-[#3F2C22] text-white w-20 h-20 rounded-full flex items-center justify-center font-black text-xl rotate-12 shadow-lg">
              NEW
            </div>
            <h3 className="text-2xl font-black mb-2">The 2026 Strategy</h3>
            <p className="text-gray-500 mb-6">Start your roadmap today. 5 Modules.</p>
            <button className="w-full py-4 bg-[#D9531E] text-white font-bold rounded-xl hover:bg-[#B84012] transition-colors flex items-center justify-center gap-2">
              <Play size={20} fill="currentColor" /> START LEARNING
            </button>
          </div>
        </div>
      </section>

      {/* 2. MAIN CONTENT GRID */}
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row gap-12">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="md:w-1/4 space-y-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#D9531E]/10">
            <h4 className="font-black text-[#D9531E] uppercase tracking-widest text-sm mb-6">Curriculum</h4>
            <nav className="space-y-4 font-bold text-[#3F2C22]/70">
              <a href="#" className="flex items-center gap-3 text-[#D9531E] bg-[#D9531E]/5 p-3 rounded-lg">
                <Star size={18} /> Foundations
              </a>
              <a href="#" className="flex items-center gap-3 hover:text-[#D9531E] p-3 transition-colors">
                <BookOpen size={18} /> Licensing 101
              </a>
              <a href="#" className="flex items-center gap-3 hover:text-[#D9531E] p-3 transition-colors">
                <CheckCircle size={18} /> Mental Health
              </a>
            </nav>
          </div>

          <div className="bg-[#3F2C22] text-white p-6 rounded-3xl text-center">
            <h4 className="font-bold mb-2">Need Help?</h4>
            <p className="text-sm opacity-60 mb-4">Direct coaching available.</p>
            <button className="bg-white text-[#3F2C22] px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">Contact</button>
          </div>
        </aside>

        {/* COURSE FEED */}
        <div className="md:w-3/4 grid md:grid-cols-2 gap-6">
          
          {/* Course Card 1 */}
          <div className="group bg-white p-8 rounded-[2.5rem] shadow-sm border border-[#D9531E]/10 hover:shadow-xl hover:border-[#D9531E] transition-all cursor-pointer">
            <div className="bg-[#FFFBF0] w-12 h-12 rounded-full flex items-center justify-center text-[#D9531E] mb-6">
              <BookOpen size={24} />
            </div>
            <h3 className="text-2xl font-black text-[#3F2C22] mb-3 group-hover:text-[#D9531E] transition-colors">Business Basics</h3>
            <p className="text-gray-500 mb-8">LLC formation, taxes, and rights management for independent artists.</p>
            <div className="flex items-center justify-between border-t border-gray-100 pt-6">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400">4 Lessons</span>
              <ArrowRight size={20} className="text-[#D9531E] group-hover:translate-x-2 transition-transform" />
            </div>
          </div>

          {/* Course Card 2 */}
          <div className="group bg-white p-8 rounded-[2.5rem] shadow-sm border border-[#D9531E]/10 hover:shadow-xl hover:border-[#D9531E] transition-all cursor-pointer">
             <div className="bg-[#FFFBF0] w-12 h-12 rounded-full flex items-center justify-center text-[#D9531E] mb-6">
              <Star size={24} />
            </div>
            <h3 className="text-2xl font-black text-[#3F2C22] mb-3 group-hover:text-[#D9531E] transition-colors">Brand Identity</h3>
            <p className="text-gray-500 mb-8">Defining your sound, your look, and your "Why" in a crowded market.</p>
            <div className="flex items-center justify-between border-t border-gray-100 pt-6">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400">6 Lessons</span>
              <ArrowRight size={20} className="text-[#D9531E] group-hover:translate-x-2 transition-transform" />
            </div>
          </div>

        </div>
      </div>

    </main>
  );
}
