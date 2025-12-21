# Query: PersistentPlayer.tsx
# ContextLines: 1

No Results
'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePlayer } from './PlayerContext';

export default function PersistentPlayer() {
  const { isPlaying, currentTrack, togglePlay } = usePlayer();
  const audioRef = useRef<HTMLAudioElement>(null);

  // Sync HTML Audio element with React State
  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 h-24 flex items-center justify-between">
      
      {/* LEFT: Track Info */}
      <div className="flex flex-col">
        <span className="text-amber-500 font-bold tracking-widest text-xs uppercase">Now Streaming</span>
        <span className="text-lg text-white font-medium truncate max-w-[150px] md:max-w-xs">
          G Putnam Music (Live)
        </span>
      </div>

      {/* CENTER: Controls */}
      <div className="flex items-center gap-6">
        <button 
          onClick={togglePlay}
          className="h-14 w-14 flex items-center justify-center rounded-full bg-amber-500 hover:bg-amber-400 text-black transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
        >
          {isPlaying ? (
            /* Pause Icon */
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
            </svg>
          ) : (
            /* Play Icon */
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-7 h-7 ml-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
            </svg>
          )}
        </button>
      </div>

      {/* RIGHT: Sponsorship Trigger */}
      <div className="hidden md:block">
        {/* CRITICAL: Using Next.js Link prevents page reload */}
        <Link 
          href="/sponsor" 
          className="text-sm font-bold text-amber-100 bg-neutral-900 border border-amber-500/50 hover:bg-amber-500 hover:text-black hover:border-transparent px-6 py-2 rounded-full transition-all duration-300"
        >
          Sponsor Project
        </Link>
      </div>

      {/* HIDDEN AUDIO ELEMENT */}
      <audio 
        ref={audioRef} 
        src={currentTrack} 
        onEnded={() => togglePlay()} // Optional: Stop playing when track ends
      />
    </div>
  );
}