import React from 'react';
import BehavioralPlayer from '../components/BehavioralPlayer';
import { BRAND_IDENTITY } from '../config/playlistConfig';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* 1. HEADER: BRAND IDENTITY */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tighter text-gray-900">
            {BRAND_IDENTITY.bandName}
          </h1>
          <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-500">
            <a href="#music" className="hover:text-blue-600 transition">Music</a>
            <a href="#inventory" className="hover:text-blue-600 transition">Inventory</a>
            <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* 2. HERO SECTION: THE BEHAVIORAL PLAYER */}
      <section id="music" className="flex-grow flex flex-col items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-2xl text-center mb-8">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Music for the <span style={{ color: BRAND_IDENTITY.primaryColor }}>Moment.</span>
          </h2>
          <p className="text-lg text-gray-600">
            Streaming intelligent selections from the {BRAND_IDENTITY.bandName} catalog.
          </p>
        </div>

        {/* This component automatically picks the playlist based on the user */}
        <div className="w-full flex justify-center">
          <BehavioralPlayer />
        </div>
      </section>

      {/* 3. BUSINESS FOOTER: LEGAL & DATA */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          
          {/* Column 1: Business Info */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-widest">Business Use</h4>
            <p className="mb-2">© 2025 G Putnam Music. All Rights Reserved.</p>
            <p>Authorized Sync Representative: Klayton Hubbard</p>
            <p className="mt-4 text-xs text-gray-600">
              System ID: GPM-AUTO-1225 | Status: Active
            </p>
          </div>

          {/* Column 2: Legal Access (Horizon Lawsuit / Evidence) */}
          <div className="md:text-right">
            <h4 className="text-white font-bold mb-4 uppercase tracking-widest">Legal Access</h4>
            <ul className="space-y-2">
              <li><a href="/legal/terms" className="hover:text-white transition">Terms of Use</a></li>
              <li><a href="/legal/privacy" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="/legal/repository" className="hover:text-white transition">Document Repository</a></li>
            </ul>
          </div>
          
        </div>
      </footer>
    </main>
  );
}