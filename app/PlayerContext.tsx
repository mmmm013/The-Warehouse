'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/lib/supabaseClient';

type PlayerContextType = {
  isPlaying: boolean;
  currentTrack: string;
  trackTitle: string;
  togglePlay: () => void;
};

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState('');
  const [trackTitle, setTrackTitle] = useState('Loading Supply Center...');

  useEffect(() => {
    async function fetchInventory() {
      // Connect to SB inventory
      const { data, error } = await supabase
        .from('inventory')
        .select('*')
        .limit(1)
        .single();

      if (error) {
        console.error('SB Connection Error:', error);
        setTrackTitle('System Offline');
      } else if (data) {
        setCurrentTrack(data.disco_url || data.url); 
        setTrackTitle(data.title || 'Untitled Track');
      }
    }

    fetchInventory();
  }, []);

  const togglePlay = () => {
    if (!currentTrack) return;
    setIsPlaying((prev) => !prev);
  };

  return (
    <PlayerContext.Provider value={{ isPlaying, currentTrack, trackTitle, togglePlay }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}