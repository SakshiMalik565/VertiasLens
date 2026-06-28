import React from 'react';
import type { Metadata } from 'next';
import Dashboard from '../components/Dashboard';

export const metadata: Metadata = {
  title: 'VeritasLens - AI Investment Research & Conviction Engine',
  description: 'An institutional-grade equities research dashboard utilizing a multi-agent LangGraph pipeline and Gemini search grounding to calculate deterministic conviction scores.',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-100 flex flex-col items-center relative overflow-x-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-950/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      
      {/* Main dashboard element */}
      <Dashboard />
      
      {/* Terminal Footer */}
      <footer className="w-full border-t border-slate-900 bg-slate-950/20 py-4 px-6 text-center font-mono text-[9px] text-slate-600">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <span>SECURED CONNECT {'//'} DECRYPTED SESSION STATUS: SECURE</span>
          <span>VERITAS LENS INC &copy; {new Date().getFullYear()} {'//'} ALL RIGHTS RESERVED</span>
        </div>
      </footer>
    </main>
  );
}
