import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

export type NavTab = 'campaign' | 'forge' | 'speed' | 'memory' | 'study';

interface HeaderProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  totalStars: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  isMuted,
  onToggleMute,
  totalStars
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => {
            sound.playClick();
            onSelectTab('campaign');
          }}
          className="flex items-center gap-2.5 text-left text-lg font-bold tracking-tight text-white hover:text-teal-400 transition-colors whitespace-nowrap shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center font-serif italic text-teal-400 text-lg font-bold">
            √
          </span>
          <span className="font-display">Surd Quest</span>
        </button>

        {/* Zone 2: 4-5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <button
            onClick={() => {
              sound.playClick();
              onSelectTab('campaign');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              currentTab === 'campaign'
                ? 'text-teal-400 border-b-2 border-teal-400 font-semibold'
                : 'hover:text-white'
            }`}
          >
            Campaign
          </button>
          <button
            onClick={() => {
              sound.playClick();
              onSelectTab('forge');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              currentTab === 'forge'
                ? 'text-teal-400 border-b-2 border-teal-400 font-semibold'
                : 'hover:text-white'
            }`}
          >
            Factor Forge
          </button>
          <button
            onClick={() => {
              sound.playClick();
              onSelectTab('speed');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              currentTab === 'speed'
                ? 'text-teal-400 border-b-2 border-teal-400 font-semibold'
                : 'hover:text-white'
            }`}
          >
            Speed Duel
          </button>
          <button
            onClick={() => {
              sound.playClick();
              onSelectTab('memory');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              currentTab === 'memory'
                ? 'text-teal-400 border-b-2 border-teal-400 font-semibold'
                : 'hover:text-white'
            }`}
          >
            Memory Match
          </button>
          <button
            onClick={() => {
              sound.playClick();
              onSelectTab('study');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              currentTab === 'study'
                ? 'text-teal-400 border-b-2 border-teal-400 font-semibold'
                : 'hover:text-white'
            }`}
          >
            Study Hall
          </button>
        </nav>

        {/* Zone 3: 1 primary action & controls */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold bg-amber-400/10 border border-amber-400/20 px-2.5 py-1.5 rounded-lg tabular-nums">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{totalStars} Stars</span>
          </div>

          <button
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title={isMuted ? 'Sound Muted' : 'Sound On'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile nav bar */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-900 bg-slate-950/95 px-2 py-2 overflow-x-auto text-xs">
        <button
          onClick={() => { sound.playClick(); onSelectTab('campaign'); }}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${currentTab === 'campaign' ? 'text-teal-400 font-semibold bg-teal-500/10' : 'text-slate-400'}`}
        >
          Campaign
        </button>
        <button
          onClick={() => { sound.playClick(); onSelectTab('forge'); }}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${currentTab === 'forge' ? 'text-teal-400 font-semibold bg-teal-500/10' : 'text-slate-400'}`}
        >
          Forge
        </button>
        <button
          onClick={() => { sound.playClick(); onSelectTab('speed'); }}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${currentTab === 'speed' ? 'text-teal-400 font-semibold bg-teal-500/10' : 'text-slate-400'}`}
        >
          Speed
        </button>
        <button
          onClick={() => { sound.playClick(); onSelectTab('memory'); }}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${currentTab === 'memory' ? 'text-teal-400 font-semibold bg-teal-500/10' : 'text-slate-400'}`}
        >
          Match
        </button>
        <button
          onClick={() => { sound.playClick(); onSelectTab('study'); }}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${currentTab === 'study' ? 'text-teal-400 font-semibold bg-teal-500/10' : 'text-slate-400'}`}
        >
          Study
        </button>
      </div>
    </header>
  );
};
