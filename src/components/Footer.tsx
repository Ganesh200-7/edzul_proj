'use client';

import React from 'react';
import { ExternalLink, ShieldCheck, Sparkles, Globe, Compass } from 'lucide-react';

interface FooterProps {
  onOpenAbout?: () => void;
  onScrollToExplore?: () => void;
  onScrollToHome?: () => void;
  isDarkMode?: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAbout,
  onScrollToExplore,
  onScrollToHome,
  isDarkMode = false,
}) => {
  return (
    <footer className="w-full relative mt-12">
      {/* Wildlife Meadow Silhouette Horizon (Hare, Wildflowers, Butterfly & Bee) */}
      {/* Light Mode: Dark charcoal silhouette | Dark Mode: Crisp white silhouette so it pops against dark background */}
      <div className="w-full overflow-hidden leading-none pointer-events-none select-none -mb-px">
        <svg
          viewBox="0 0 1440 160"
          className={`w-full h-24 sm:h-32 md:h-40 block transition-colors duration-300 ${
            isDarkMode ? 'text-stone-100' : 'text-[#231f20]'
          }`}
          preserveAspectRatio="none"
          fill="currentColor"
          aria-hidden="true"
        >
          {/* Rolling Meadow Ground */}
          <path d="M0,126 C240,118 480,128 720,130 C960,132 1200,122 1440,128 L1440,160 L0,160 Z" />

          {/* Left Grass Tufts & Poppies */}
          <path d="M18,128 L10,88 L22,124 L26,76 L32,125 L42,92 L44,126 Z" />
          <path d="M56,127 L52,96 C52,92 60,92 60,96 L58,127 Z" />
          <circle cx="56" cy="90" r="6" />
          <path d="M78,127 L74,102 L82,126 L88,94 L92,126 Z" />

          {/* Sitting Hare / Rabbit Silhouette */}
          <path d="M120,126 C118,112 124,96 136,84 C140,74 143,66 149,62 C148,50 142,32 146,24 C150,20 155,28 157,42 C160,30 166,22 170,26 C173,32 167,48 163,58 C172,62 177,70 175,78 C173,83 166,84 162,84 C166,94 170,108 168,126 L154,126 L151,114 L145,126 Z" />

          {/* Mid-Left Wildflowers & Grass */}
          <path d="M210,126 L202,94 L214,124 L220,84 L226,125 L234,96 L236,126 Z" />
          <path d="M254,126 L254,90" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="254" cy="86" r="7" />
          <path d="M278,126 L276,94" stroke="currentColor" strokeWidth="2.2" />
          <ellipse cx="276" cy="88" rx="6" ry="8" />
          <path d="M298,127 L294,100 L302,126 L308,92 L314,127 Z" />

          {/* Flying Butterfly Silhouette */}
          <g transform="translate(820, 26) rotate(14)">
            <ellipse cx="14" cy="18" rx="2" ry="11" />
            <path d="M12,14 C2,2 -6,6 -2,16 C2,22 8,20 12,18 Z" />
            <path d="M16,14 C26,2 34,6 30,16 C26,22 20,20 16,18 Z" />
            <path d="M12,18 C4,20 0,28 6,30 C10,30 12,24 12,20 Z" />
            <path d="M16,18 C24,20 28,28 22,30 C18,30 16,24 16,20 Z" />
          </g>

          {/* Flying Bee Silhouette */}
          <g transform="translate(1030, 52) rotate(-18)">
            <ellipse cx="10" cy="10" rx="7" ry="4.5" />
            <ellipse cx="8" cy="4" rx="4" ry="6" transform="rotate(-20 8 4)" />
            <ellipse cx="12" cy="4" rx="3.5" ry="5.5" transform="rotate(20 12 4)" />
          </g>

          {/* Right Meadow Grasses, Ferns & Wildflowers */}
          <path d="M930,130 L922,98 L934,126 L940,86 L946,128 L956,94 L960,130 Z" />
          <path d="M982,130 L980,82" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="980" cy="78" r="6.5" />
          <path d="M1012,129 L1004,92 L1016,126 L1024,78 L1030,127 L1042,90 L1046,129 Z" />
          <path d="M1076,128 L1076,74" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="1076" cy="70" r="7" />
          <path d="M1110,128 L1100,88 L1114,124 L1122,68 L1130,124 L1144,86 L1148,128 Z" />
          <path d="M1176,127 L1170,84 L1182,124 L1190,64 L1196,124 L1210,82 L1214,127 Z" />
          <path d="M1248,127 L1246,72" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="1246" cy="68" r="7.5" />
          <path d="M1284,128 L1274,88 L1288,124 L1298,74 L1306,125 L1320,86 L1326,128 Z" />
          <path d="M1354,128 L1352,78" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="1352" cy="74" r="7" />
          <path d="M1384,128 L1376,94 L1390,124 L1398,82 L1406,126 L1420,90 L1426,128 Z" />
        </svg>
      </div>

      {/* Footer Body: Charcoal in Light Mode, Crisp White in Dark Mode */}
      <div
        className={`w-full pt-8 pb-12 text-xs transition-colors duration-300 ${
          isDarkMode ? 'bg-stone-100 text-stone-700' : 'bg-[#231f20] text-stone-300'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand & Mission & Slogan */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-3 font-extrabold text-lg font-display">
                <div
                  className={`w-11 h-11 rounded-xl bg-white p-0.5 flex items-center justify-center shadow-md overflow-hidden border ${
                    isDarkMode ? 'border-stone-300' : 'border-transparent'
                  }`}
                >
                  <img
                    src="/images/wildlife-logo.jpg"
                    alt="WildLife Explorer Logo"
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
                <span className={isDarkMode ? 'text-stone-900' : 'text-white'}>
                  WildLife{' '}
                  <span className={isDarkMode ? 'text-emerald-700' : 'text-emerald-400'}>
                    Explorer
                  </span>
                </span>
              </div>
              <p
                className={`text-sm leading-relaxed max-w-md ${
                  isDarkMode ? 'text-stone-600' : 'text-stone-300'
                }`}
              >
                A global biodiversity discovery platform connecting nature explorers, researchers, and students with verified species taxonomy and real-world field observation records worldwide.
              </p>
              <div
                className={`p-3.5 rounded-2xl border inline-block ${
                  isDarkMode
                    ? 'bg-emerald-50 border-emerald-200'
                    : 'bg-white/[0.05] border-white/10'
                }`}
              >
                <span
                  className={`text-[10px] uppercase tracking-wider font-bold ${
                    isDarkMode ? 'text-emerald-700' : 'text-emerald-400'
                  }`}
                >
                  Project Mission:
                </span>
                <div
                  className={`font-extrabold text-sm italic font-serif mt-0.5 ${
                    isDarkMode ? 'text-stone-900' : 'text-white'
                  }`}
                >
                  &ldquo;Exploring today. Conserving tomorrow.&rdquo;
                </div>
              </div>
            </div>

            {/* Navigation & Details */}
            <div className="space-y-3">
              <div
                className={`font-bold uppercase tracking-wider text-[11px] font-display ${
                  isDarkMode ? 'text-stone-900' : 'text-white'
                }`}
              >
                Quick Navigation
              </div>
              <ul className={`space-y-2.5 ${isDarkMode ? 'text-stone-700' : 'text-stone-300'}`}>
                <li>
                  <button
                    onClick={onScrollToHome}
                    className={`transition-colors cursor-pointer flex items-center gap-1.5 ${
                      isDarkMode ? 'hover:text-emerald-700' : 'hover:text-emerald-300'
                    }`}
                  >
                    <Compass
                      className={`w-3.5 h-3.5 ${
                        isDarkMode ? 'text-emerald-600' : 'text-emerald-400'
                      }`}
                    />
                    <span>Home</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={onScrollToExplore}
                    className={`transition-colors cursor-pointer flex items-center gap-1.5 ${
                      isDarkMode ? 'hover:text-emerald-700' : 'hover:text-emerald-300'
                    }`}
                  >
                    <Globe
                      className={`w-3.5 h-3.5 ${
                        isDarkMode ? 'text-emerald-600' : 'text-emerald-400'
                      }`}
                    />
                    <span>Explore Wildlife</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={onOpenAbout}
                    className={`transition-colors cursor-pointer flex items-center gap-1.5 ${
                      isDarkMode ? 'hover:text-emerald-700' : 'hover:text-emerald-300'
                    }`}
                  >
                    <Sparkles
                      className={`w-3.5 h-3.5 ${
                        isDarkMode ? 'text-emerald-600' : 'text-emerald-400'
                      }`}
                    />
                    <span>About Project</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Scientific Data Source & Compliance */}
            <div className="space-y-3">
              <div
                className={`font-bold uppercase tracking-wider text-[11px] font-display ${
                  isDarkMode ? 'text-stone-900' : 'text-white'
                }`}
              >
                Biodiversity Data
              </div>
              <ul className={`space-y-2.5 ${isDarkMode ? 'text-stone-700' : 'text-stone-300'}`}>
                <li>
                  <a
                    href="https://www.gbif.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-colors inline-flex items-center gap-1.5 ${
                      isDarkMode ? 'hover:text-emerald-700' : 'hover:text-emerald-300'
                    }`}
                  >
                    <span>GBIF Public Occurrence API</span>
                    <ExternalLink
                      className={`w-3 h-3 ${
                        isDarkMode ? 'text-emerald-600' : 'text-emerald-400'
                      }`}
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.inaturalist.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-colors inline-flex items-center gap-1.5 ${
                      isDarkMode ? 'hover:text-emerald-700' : 'hover:text-emerald-300'
                    }`}
                  >
                    <span>iNaturalist Taxa API</span>
                    <ExternalLink
                      className={`w-3 h-3 ${
                        isDarkMode ? 'text-emerald-600' : 'text-emerald-400'
                      }`}
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.openstreetmap.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-colors inline-flex items-center gap-1.5 ${
                      isDarkMode ? 'hover:text-emerald-700' : 'hover:text-emerald-300'
                    }`}
                  >
                    <span>OpenStreetMap &amp; Esri GIS</span>
                    <ExternalLink
                      className={`w-3 h-3 ${
                        isDarkMode ? 'text-emerald-600' : 'text-emerald-400'
                      }`}
                    />
                  </a>
                </li>
              </ul>
              <div
                className={`flex items-center gap-1.5 font-bold pt-1 ${
                  isDarkMode ? 'text-emerald-700' : 'text-emerald-400'
                }`}
              >
                <ShieldCheck
                  className={`w-4 h-4 ${isDarkMode ? 'text-emerald-600' : 'text-emerald-400'}`}
                />
                <span>Open Science Compliant</span>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className={`pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
              isDarkMode ? 'border-stone-300 text-stone-600' : 'border-white/10 text-stone-400'
            }`}
          >
            <div>
              &copy; 2026 WildLife Explorer &bull; Academic Project. Open Science &amp; Citizen Biodiversity Discovery.
            </div>
            <div
              className={`flex items-center gap-2 font-mono text-[11px] ${
                isDarkMode ? 'text-stone-600' : 'text-stone-400'
              }`}
            >
              <span>Next.js 16</span>
              <span>&bull;</span>
              <span>TypeScript</span>
              <span>&bull;</span>
              <span>GBIF API</span>
              <span>&bull;</span>
              <span>Esri &amp; Leaflet</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
