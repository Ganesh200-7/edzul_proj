'use client';

import React, { useState } from 'react';
import {
  Search,
  Sparkles,
  X,
  AlertCircle,
  Compass,
  Camera,
  Globe2,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface HeroSectionProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
  currentQuery: string;
  isDarkMode?: boolean;
}

const POPULAR_SPECIES = [
  { name: 'Elephant', badge: 'Mammal' },
  { name: 'Tiger', badge: 'Big Cat' },
  { name: 'Peacock', badge: 'Bird' },
  { name: 'Monarch Butterfly', badge: 'Insect' },
  { name: 'Bald Eagle', badge: 'Raptor' },
  { name: 'Bottlenose Dolphin', badge: 'Marine' },
  { name: 'Axolotl', badge: 'Amphibian' },
  { name: 'White-tailed Deer', badge: 'Ungulate' },
  { name: 'Wolf', badge: 'Canid' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSearch,
  isLoading,
  currentQuery,
  isDarkMode = false,
}) => {
  const [searchInput, setSearchInput] = useState(currentQuery);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim();
    if (!query) {
      setValidationError('Please enter a species name or common name before searching.');
      return;
    }
    setValidationError(null);
    onSearch(query);
  };

  const handleQuickSearch = (species: string) => {
    setSearchInput(species);
    setValidationError(null);
    onSearch(species);
  };

  const handleClear = () => {
    setSearchInput('');
    setValidationError(null);
  };

  return (
    <section
      className={`relative w-full overflow-hidden py-12 sm:py-16 border-b transition-colors duration-300 ${
        isDarkMode
          ? 'bg-gradient-to-b from-[#041811] via-[#061f16] to-[#03120c] text-stone-100 border-white/15'
          : 'bg-gradient-to-b from-[#eef7f2] via-[#f7fbf9] to-[#ffffff] text-stone-900 border-stone-200/80'
      }`}
    >
      {/* Top Accent Border Line */}
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
          isDarkMode
            ? 'from-emerald-400/20 via-white/60 to-emerald-400/20'
            : 'from-emerald-300 via-emerald-600 to-teal-400'
        }`}
      />

      {/* Soft Ambient Glow */}
      <div
        className={`absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full blur-[120px] pointer-events-none ${
          isDarkMode ? 'bg-emerald-500/12' : 'bg-emerald-300/25'
        }`}
      />
      <div
        className={`absolute -bottom-24 right-1/4 w-[380px] h-[380px] rounded-full blur-[120px] pointer-events-none ${
          isDarkMode ? 'bg-teal-400/10' : 'bg-teal-200/25'
        }`}
      />

      {/* Contained Wildlife Line-Art Sketch (Spans max-w-7xl so it never clips) */}
      <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center">
        <svg
          aria-hidden="true"
          className={`w-full max-w-7xl h-full transition-colors duration-300 ${
            isDarkMode ? 'text-white/25' : 'text-emerald-800/15'
          }`}
          viewBox="0 0 1200 460"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
        >
          {/* Bottom Rolling Hills */}
          <path
            d="M20 400 C 260 350, 480 420, 740 370 C 940 335, 1080 390, 1180 360"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M20 425 C 300 385, 520 445, 790 400 C 980 370, 1090 420, 1180 395"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="5 6"
          />

          {/* Left Botanical Branch & Leaves */}
          <g transform="translate(36, 65)" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 250 C 32 185, 62 125, 108 62" />
            <path d="M50 175 C 24 162, 14 138, 22 118 C 42 126, 54 148, 50 175 Z" />
            <path d="M74 132 C 102 128, 124 110, 130 88 C 108 86, 86 104, 74 132 Z" />
            <path d="M92 94 C 72 78, 64 56, 72 36 C 90 46, 100 68, 92 94 Z" />
            <path d="M34 218 C 64 215, 84 200, 90 180 C 68 178, 46 194, 34 218 Z" />
          </g>

          {/* Right Mountain Ridge, Pine Trees & Soaring Birds */}
          <g transform="translate(915, 55)" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M25 46 Q 38 32, 52 46 Q 66 32, 80 46" />
            <path d="M92 26 Q 101 16, 111 26 Q 121 16, 131 26" />
            <path d="M10 270 L 75 165 L 130 225 L 185 145 L 250 270" />
            <path d="M208 270 L 208 192 M 192 238 L 208 214 L 224 238 M 196 216 L 208 196 L 220 216" />
            <path d="M238 270 L 238 216 M 226 248 L 238 230 L 250 248" />
          </g>

          {/* Subtle Center Compass Ring */}
          <circle cx="600" cy="145" r="155" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Top Tag Pill */}
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest border mb-5 backdrop-blur-md ${
                isDarkMode
                  ? 'bg-white/10 text-white border-white/25'
                  : 'bg-emerald-600/10 text-emerald-800 border-emerald-600/25'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>WildLife Explorer &bull; Global Species Discovery</span>
            </div>

            {/* Heading */}
            <h1
              className={`text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight font-display mb-4 leading-[1.12] ${
                isDarkMode ? 'text-white' : 'text-stone-900'
              }`}
            >
              Discover Earth&apos;s{' '}
              <span
                className={`bg-clip-text text-transparent bg-gradient-to-r ${
                  isDarkMode
                    ? 'from-emerald-300 via-teal-200 to-white'
                    : 'from-emerald-700 via-teal-600 to-green-700'
                }`}
              >
                Incredible Wildlife
              </span>
            </h1>

            {/* Concise Subtitle */}
            <p
              className={`text-sm sm:text-lg font-medium mb-8 max-w-2xl mx-auto leading-relaxed ${
                isDarkMode ? 'text-stone-200' : 'text-stone-600'
              }`}
            >
              Search any animal to explore verified taxonomy, real-world GPS sightings, and licensed wildlife photography from GBIF &amp; iNaturalist.
            </p>

            {/* Search Bar Form */}
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-5">
              <div
                className={`relative flex items-center rounded-2xl p-1.5 transition-all duration-300 border ${
                  isDarkMode
                    ? 'bg-stone-900/95 text-white border-white/25 shadow-2xl shadow-black/50 focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-500/20'
                    : 'bg-white text-stone-900 border-stone-200 shadow-xl shadow-emerald-950/8 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/15'
                }`}
              >
                <div className={`pl-3.5 pr-2 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  id="species-search-input"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Search animal (e.g., tiger, peacock, axolotl, deer)..."
                  className={`w-full bg-transparent border-0 py-2.5 sm:py-3 focus:outline-none text-sm sm:text-base font-semibold ${
                    isDarkMode
                      ? 'text-white placeholder:text-stone-400'
                      : 'text-stone-900 placeholder:text-stone-400'
                  }`}
                  disabled={isLoading}
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className={`p-2 transition-colors cursor-pointer mr-1 ${
                      isDarkMode ? 'text-stone-400 hover:text-white' : 'text-stone-400 hover:text-stone-700'
                    }`}
                    title="Clear input"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  id="species-search-button"
                  disabled={isLoading}
                  className="ml-1 inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 active:scale-95 text-white shadow-md shadow-emerald-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer btn-premium shrink-0"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span className="hidden sm:inline">Searching...</span>
                    </>
                  ) : (
                    <>
                      <span>Explore</span>
                      <Sparkles className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Validation Error Message */}
              {validationError && (
                <div
                  className={`flex items-center justify-center gap-1.5 text-xs mt-3 font-medium py-1.5 px-4 rounded-xl border w-fit mx-auto shadow-sm ${
                    isDarkMode
                      ? 'text-rose-200 bg-rose-950/80 border-rose-500/40'
                      : 'text-rose-700 bg-rose-50 border-rose-200'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                  <span>{validationError}</span>
                </div>
              )}
            </form>

            {/* Quick Suggestion Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
              <span
                className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 mr-1 ${
                  isDarkMode ? 'text-emerald-300' : 'text-emerald-800'
                }`}
              >
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Popular:</span>
              </span>
              {POPULAR_SPECIES.map((species) => (
                <button
                  key={species.name}
                  type="button"
                  onClick={() => handleQuickSearch(species.name)}
                  className={`group text-xs px-3 py-1.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-xs active:scale-95 ${
                    isDarkMode
                      ? 'bg-white/[0.07] hover:bg-white/[0.14] text-white border-white/20 hover:border-emerald-400/60'
                      : 'bg-white/95 hover:bg-emerald-50 text-stone-800 border-stone-200/90 hover:border-emerald-400'
                  }`}
                >
                  <span className="font-semibold">{species.name}</span>
                  <span
                    className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded-md ${
                      isDarkMode
                        ? 'text-emerald-300 bg-black/40'
                        : 'text-emerald-700 bg-emerald-100/80'
                    }`}
                  >
                    {species.badge}
                  </span>
                </button>
              ))}
            </div>

            {/* Feature Highlights Section */}
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 mt-10 pt-8 border-t text-left ${
                isDarkMode ? 'border-white/15' : 'border-emerald-200/70'
              }`}
            >
              <div
                className={`p-4 rounded-2xl border transition-all duration-300 card-3d flex items-start gap-3 ${
                  isDarkMode
                    ? 'bg-white/[0.05] hover:bg-white/[0.09] border-white/15'
                    : 'bg-white/95 hover:bg-white border-stone-200/90 shadow-xs'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl border shrink-0 ${
                    isDarkMode
                      ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  }`}
                >
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <div className={`text-xs font-bold font-display ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>
                    Species Discovery
                  </div>
                  <div className={`text-[11px] mt-0.5 leading-snug ${isDarkMode ? 'text-stone-300' : 'text-stone-600'}`}>
                    Simple animal family tree &amp; taxonomy
                  </div>
                </div>
              </div>

              <div
                className={`p-4 rounded-2xl border transition-all duration-300 card-3d flex items-start gap-3 ${
                  isDarkMode
                    ? 'bg-white/[0.05] hover:bg-white/[0.09] border-white/15'
                    : 'bg-white/95 hover:bg-white border-stone-200/90 shadow-xs'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl border shrink-0 ${
                    isDarkMode
                      ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  }`}
                >
                  <Globe2 className="w-5 h-5" />
                </div>
                <div>
                  <div className={`text-xs font-bold font-display ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>
                    Spatial Records
                  </div>
                  <div className={`text-[11px] mt-0.5 leading-snug ${isDarkMode ? 'text-stone-300' : 'text-stone-600'}`}>
                    Interactive GIS sightings across countries
                  </div>
                </div>
              </div>

              <div
                className={`p-4 rounded-2xl border transition-all duration-300 card-3d flex items-start gap-3 ${
                  isDarkMode
                    ? 'bg-white/[0.05] hover:bg-white/[0.09] border-white/15'
                    : 'bg-white/95 hover:bg-white border-stone-200/90 shadow-xs'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl border shrink-0 ${
                    isDarkMode
                      ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  }`}
                >
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <div className={`text-xs font-bold font-display ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>
                    Wildlife Imagery
                  </div>
                  <div className={`text-[11px] mt-0.5 leading-snug ${isDarkMode ? 'text-stone-300' : 'text-stone-600'}`}>
                    Verified CC-licensed wildlife photographs
                  </div>
                </div>
              </div>

              <div
                className={`p-4 rounded-2xl border transition-all duration-300 card-3d flex items-start gap-3 ${
                  isDarkMode
                    ? 'bg-white/[0.05] hover:bg-white/[0.09] border-white/15'
                    : 'bg-white/95 hover:bg-white border-stone-200/90 shadow-xs'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl border shrink-0 ${
                    isDarkMode
                      ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  }`}
                >
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className={`text-xs font-bold font-display ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>
                    GBIF &amp; iNat Data
                  </div>
                  <div className={`text-[11px] mt-0.5 leading-snug ${isDarkMode ? 'text-stone-300' : 'text-stone-600'}`}>
                    Authentic, multi-source biodiversity data
                  </div>
                </div>
              </div>
            </div>
        </div>
    </section>
  );
};
