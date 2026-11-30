'use client';

import React, { useState } from 'react';
import { Globe, Database, Wifi, Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  isSampleMode: boolean;
  onToggleSampleMode: () => void;
  onOpenAbout?: () => void;
  onScrollToExplore?: () => void;
  onScrollToHome?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isSampleMode,
  onToggleSampleMode,
  onOpenAbout,
  onScrollToExplore,
  onScrollToHome,
  isDarkMode = false,
  onToggleDarkMode,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (action?: () => void) => {
    setIsMobileMenuOpen(false);
    action?.();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-xl border-b transition-all duration-300 ${
        isDarkMode
          ? 'bg-stone-950/90 border-emerald-500/20 text-stone-100 shadow-xl shadow-black/30'
          : 'bg-white/90 border-stone-200/90 text-stone-900 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <button
          onClick={() => handleNavClick(onScrollToHome)}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none shrink-0"
        >
          <div
            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white p-0.5 flex items-center justify-center shadow-md border overflow-hidden group-hover:scale-105 transition-transform duration-300 ${
              isDarkMode ? 'border-emerald-400/40 shadow-black/50' : 'border-stone-200 shadow-stone-200/80'
            }`}
          >
            <img
              src="/images/wildlife-logo.jpg"
              alt="WildLife Explorer Logo"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span
                className={`text-lg sm:text-xl font-extrabold tracking-tight font-display ${
                  isDarkMode ? 'text-white' : 'text-stone-900'
                }`}
              >
                WildLife <span className="text-emerald-600 dark:text-emerald-400">Explorer</span>
              </span>
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                  isDarkMode
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                GBIF Verified
              </span>
            </div>
            <p
              className={`text-[11px] hidden sm:block font-medium ${
                isDarkMode ? 'text-stone-400' : 'text-stone-500'
              }`}
            >
              Global Species Discovery &amp; Biodiversity Platform
            </p>
          </div>
        </button>

        {/* Center Navigation Pills */}
        <nav
          className={`hidden md:flex items-center gap-1 p-1 rounded-2xl border ${
            isDarkMode
              ? 'bg-stone-900/80 border-stone-800 text-stone-300'
              : 'bg-stone-100/90 border-stone-200/80 text-stone-700'
          }`}
        >
          <button
            onClick={onScrollToHome}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isDarkMode
                ? 'hover:bg-stone-800 hover:text-white'
                : 'hover:bg-white hover:text-stone-950 hover:shadow-xs'
            }`}
          >
            Home
          </button>
          <button
            onClick={onScrollToExplore}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isDarkMode
                ? 'hover:bg-stone-800 hover:text-white'
                : 'hover:bg-white hover:text-stone-950 hover:shadow-xs'
            }`}
          >
            Species &amp; Map
          </button>
          <button
            onClick={onOpenAbout}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isDarkMode
                ? 'hover:bg-stone-800 hover:text-white'
                : 'hover:bg-white hover:text-stone-950 hover:shadow-xs'
            }`}
          >
            About Project
          </button>
        </nav>

        {/* Right Actions Toolbar */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Live vs Offline Sample Mode Switcher */}
          <button
            onClick={onToggleSampleMode}
            type="button"
            className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer active:scale-95 ${
              isSampleMode
                ? isDarkMode
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 hover:bg-amber-500/25'
                  : 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
                : isDarkMode
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
            }`}
            title="Toggle between Live GBIF API network stream and Offline Curated Sample dataset"
          >
            {isSampleMode ? (
              <>
                <Database className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">Offline Mode</span>
                <span className="sm:hidden">Offline</span>
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5 shrink-0 animate-pulse" />
                <span className="hidden sm:inline">Live API</span>
                <span className="sm:hidden">Live</span>
              </>
            )}
          </button>

          {/* Theme Toggle Button */}
          {onToggleDarkMode && (
            <button
              onClick={onToggleDarkMode}
              type="button"
              className={`p-2 rounded-xl border transition-all cursor-pointer active:scale-90 ${
                isDarkMode
                  ? 'bg-stone-900 hover:bg-stone-800 text-amber-300 border-stone-700'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border-stone-200'
              }`}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle color theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          {/* External Link to GBIF */}
          <a
            href="https://www.gbif.org"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden lg:inline-flex items-center gap-1 text-xs font-bold px-3 py-2 rounded-xl border transition-colors ${
              isDarkMode
                ? 'bg-stone-900 border-stone-800 text-stone-300 hover:text-white hover:border-stone-700'
                : 'bg-stone-50 border-stone-200 text-stone-700 hover:text-stone-950 hover:bg-stone-100'
            }`}
            title="Visit Global Biodiversity Information Facility"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>GBIF.org</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className={`md:hidden p-2 rounded-xl border transition-colors cursor-pointer ${
              isDarkMode
                ? 'bg-stone-900 border-stone-800 text-stone-200 hover:bg-stone-800'
                : 'bg-stone-100 border-stone-200 text-stone-800 hover:bg-stone-200'
            }`}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {isMobileMenuOpen && (
        <div
          className={`md:hidden border-t px-4 py-3 space-y-1.5 ${
            isDarkMode
              ? 'bg-stone-950 border-stone-800 text-stone-200'
              : 'bg-white border-stone-200 text-stone-800'
          }`}
        >
          <button
            onClick={() => handleNavClick(onScrollToHome)}
            className={`w-full text-left px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              isDarkMode ? 'hover:bg-stone-900' : 'hover:bg-stone-100'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick(onScrollToExplore)}
            className={`w-full text-left px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              isDarkMode ? 'hover:bg-stone-900' : 'hover:bg-stone-100'
            }`}
          >
            Species &amp; Map
          </button>
          <button
            onClick={() => handleNavClick(onOpenAbout)}
            className={`w-full text-left px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              isDarkMode ? 'hover:bg-stone-900' : 'hover:bg-stone-100'
            }`}
          >
            About Project
          </button>
        </div>
      )}
    </header>
  );
};
