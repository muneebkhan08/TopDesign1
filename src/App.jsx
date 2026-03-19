import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import HeroCanvas from './components/HeroCanvas';
import Navbar from './components/Navbar';
import DashboardMockup from './components/DashboardMockup';

const ProductivitySection = lazy(() => import('./components/ProductivitySection'));
const CollaborationSection = lazy(() => import('./components/CollaborationSection'));
const GitHubSection = lazy(() => import('./components/GitHubSection'));
const MetaBrainSection = lazy(() => import('./components/MetaBrainSection'));
const KnowledgeSection = lazy(() => import('./components/KnowledgeSection'));
const JoinSection = lazy(() => import('./components/JoinSection'));
const Footer = lazy(() => import('./components/Footer'));

const badges = [
  'Team Planner', 'Project Management', 'Virtual Office',
  'Chat', 'Documents', 'Inbox',
];

function App() {
  return (
    <div className="relative w-full min-h-screen bg-[#000000] font-sans">
      <Navbar />

      {/* ═══════════════════════════════════════════════════════════
          SECTION 1: HERO — Cinematic beam + Dashboard
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden min-h-screen lg:min-h-[120vh]">
        {/* Subtle grid background */}
        <div 
          className="absolute inset-0 z-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* WebGL Canvas — beam descending from top center */}
        <div className="absolute inset-0 z-[1]">
          <HeroCanvas />
        </div>

        {/* Dark blur behind the text specifically for high readability */}
        <div className="absolute top-20 left-0 w-full md:w-[900px] h-[600px] bg-black/60 blur-[80px] rounded-full -translate-x-1/4 z-[2] pointer-events-none" />

        {/* Radial ambient glow behind the beam area */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] md:w-[800px] h-[300px] md:h-[600px] bg-gradient-radial from-blue-500/[0.03] via-violet-500/[0.015] to-transparent rounded-full blur-[100px] z-[0]" />

        {/* Hero text — LEFT aligned */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-6 md:px-12 lg:px-20 pt-28 sm:pt-32 md:pt-40">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-2xl text-center sm:text-left mx-auto sm:mx-0"
          >
            <h1 className="text-[44px] leading-[0.95] sm:leading-[0.95] sm:text-5xl md:text-6xl lg:text-[88px] font-bold tracking-[-0.04em] mb-5 sm:mb-7">
              <span className="text-gradient-white">Everything App</span><br />
              <span className="text-white/50">for your teams</span>
            </h1>
            <p className="text-[13px] leading-relaxed sm:text-base md:text-lg text-white/40 max-w-[280px] sm:max-w-lg mb-8 sm:mb-10 mx-auto sm:mx-0 font-medium">
              Huly, an open-source platform, serves as an all-in-one replacement of Linear, Jira, Slack, and Notion.
            </p>
            <div className="relative inline-block mt-2">
              <a
                href="#"
                className="group relative inline-flex items-center justify-center px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#f4f4f4] overflow-hidden transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] z-10 shadow-[inset_0_0_10px_rgba(255,255,255,0.8)]"
              >
                {/* Background Base */}
                <div className="absolute inset-0 bg-[#e4e4e4] z-0" />
                
                {/* Animated glowing core moving across the button */}
                <motion.div 
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-32 h-32 pointer-events-none z-0 flex items-center justify-center"
                  animate={{ left: ['0%', '100%', '0%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="absolute w-28 h-28 bg-[#ff5100] rounded-full blur-[14px]" />
                  <div className="absolute w-14 h-14 bg-[#ffffff] rounded-full blur-[10px]" />
                </motion.div>
                
                <span className="relative z-10 flex items-center gap-2 text-[#5c2b18] font-[800] text-[11px] sm:text-[13px] tracking-widest">
                  SEE IN ACTION 
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </a>
            </div>
          </motion.div>

          {/* Badge pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 sm:mt-12 mb-10 sm:mb-16"
          >
            <div className="flex items-center gap-2 text-[10px] sm:text-xs text-white/15 mb-3">
              Everything you need for productive team work:
            </div>
            <div className="flex gap-1.5 sm:gap-2.5 flex-wrap">
              {badges.map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + i * 0.08, duration: 0.4 }}
                  className="badge-pill badge-dark text-[11px] sm:text-sm px-3 sm:px-5 py-1.5 sm:py-2.5"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Dashboard mockup at the bottom */}
        <div className="relative z-10 px-0 sm:px-4 md:px-8 lg:px-12 pb-0 overflow-visible">
          <DashboardMockup />
        </div>
      </section>

      {/* Gradient transition: dashboard fades into content below */}
      <div className="h-20 bg-gradient-to-b from-[#0d0e11] to-[#050505] relative z-10" />

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2: Unmatched Productivity (Dark)
      ═══════════════════════════════════════════════════════════ */}
      <Suspense fallback={null}>
        <ProductivitySection />
      </Suspense>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 3: Work Together (White/Light Background)
      ═══════════════════════════════════════════════════════════ */}
      <Suspense fallback={null}>
        <CollaborationSection />
      </Suspense>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 4: Sync with GitHub (Dark)
      ═══════════════════════════════════════════════════════════ */}
      <Suspense fallback={null}>
        <GitHubSection />
      </Suspense>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 5: Huly MetaBrain (Dark)
      ═══════════════════════════════════════════════════════════ */}
      <Suspense fallback={null}>
        <MetaBrainSection />
      </Suspense>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 6: Knowledge at Your Fingertips (White/Light)
      ═══════════════════════════════════════════════════════════ */}
      <Suspense fallback={null}>
        <KnowledgeSection />
      </Suspense>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 7: Join Section
      ═══════════════════════════════════════════════════════════ */}
      <Suspense fallback={null}>
        <JoinSection />
      </Suspense>

      {/* ═══════════════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════════════ */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
