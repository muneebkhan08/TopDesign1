import React from 'react';
import { motion } from 'framer-motion';

/* ═══════════════════════════════════════════════════════════════
   KEYBOARD SHORTCUTS MOCKUP — Command palette with actions
═══════════════════════════════════════════════════════════════ */
function KeyboardShortcutsMockup() {
  return (
    <div className="relative w-full h-full bg-[#0c0d10] rounded-xl overflow-hidden">
      {/* Amber glow top-left */}
      <div className="absolute -top-12 -left-12 w-48 h-48 bg-gradient-to-br from-amber-500/40 via-orange-500/20 to-transparent blur-[60px] pointer-events-none" />
      <div className="absolute -top-6 -left-6 w-28 h-28 bg-amber-400/15 blur-[30px] pointer-events-none" />

      <div className="relative z-10 flex items-center justify-center h-full p-6 pt-16">
        {/* Command palette card */}
        <div className="w-full max-w-[320px] rounded-xl bg-[#18191d] border border-white/[0.08] shadow-2xl shadow-black/50 overflow-hidden">
          {/* Search bar */}
          <div className="flex items-center gap-2.5 px-4 py-3 border-b border-white/[0.06]">
            <svg className="w-4 h-4 text-white/25" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <span className="text-sm text-white/40">Run command...</span>
            <span className="ml-auto text-white/15 text-xs cursor-pointer">✕</span>
          </div>
          {/* Actions section */}
          <div className="p-2">
            <div className="px-3 py-1.5 text-[9px] text-white/25 uppercase tracking-wider font-medium">Actions</div>
            {[
              { label: 'Mark Task as Done', icon: '✓', shortcut: null, active: true },
              { label: 'Open To Do List', icon: '☐', shortcut: null },
              { label: 'Switch to Timeline View', icon: '≡', shortcut: 'M' },
            ].map((action, i) => (
              <div key={i} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] ${
                action.active ? 'bg-white/[0.06] text-white/80' : 'text-white/45 hover:bg-white/[0.03]'
              } transition-colors`}>
                <span className="text-white/30 text-xs w-4 text-center">{action.icon}</span>
                <span className="flex-1">{action.label}</span>
                {action.active && (
                  <div className="w-5 h-5 rounded bg-blue-500/80 flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold">✓</span>
                  </div>
                )}
                {action.shortcut && (
                  <kbd className="px-2 py-0.5 rounded bg-white/[0.06] text-white/30 text-[10px] font-mono">{action.shortcut}</kbd>
                )}
              </div>
            ))}
          </div>
          {/* Keyboard row at bottom */}
          <div className="flex items-center gap-1 px-3 py-2.5 border-t border-white/[0.06]">
            {['S', 'C', 'V', 'B', 'N', 'M', ','].map((key) => (
              <div key={key} className="w-7 h-7 rounded-md bg-[#0c0d10] border border-white/[0.08] flex items-center justify-center text-[10px] text-white/25 font-mono">{key}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TEAM PLANNER MOCKUP — Today view with task cards
═══════════════════════════════════════════════════════════════ */
function TeamPlannerMockup() {
  return (
    <div className="relative w-full h-full bg-[#0c0d10] rounded-xl overflow-hidden">
      {/* Amber glow top-right */}
      <div className="absolute -top-12 -right-12 w-52 h-52 bg-gradient-to-bl from-amber-500/35 via-orange-500/15 to-transparent blur-[60px] pointer-events-none" />
      <div className="absolute -top-6 -right-6 w-28 h-28 bg-amber-400/12 blur-[30px] pointer-events-none" />

      <div className="relative z-10 flex h-full p-4 pt-12 gap-3 overflow-hidden">
        {/* Left area — blurred background content */}
        <div className="w-[30%] shrink-0 space-y-2 opacity-40 blur-[1px]">
          <div className="h-3 w-3/4 rounded bg-white/[0.06]" />
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.04]">
            <div className="h-2 w-full rounded bg-white/[0.06] mb-2" />
            <div className="h-2 w-2/3 rounded bg-white/[0.06] mb-3" />
            <div className="h-2 w-1/2 rounded bg-white/[0.04]" />
          </div>
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.04]">
            <div className="h-2 w-full rounded bg-white/[0.06] mb-2" />
            <div className="h-2 w-1/2 rounded bg-white/[0.04]" />
          </div>
        </div>

        {/* Main planner cards */}
        <div className="flex-1 space-y-2.5">
          {/* Today header */}
          <div className="flex items-center justify-between mb-1">
            <span className="text-white/80 font-semibold text-sm">Today</span>
            <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-white/20 text-xs">+</div>
          </div>

          {/* High priority task */}
          <div className="p-3.5 rounded-xl bg-[#18191d] border border-white/[0.06]">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-red-500/20 text-red-400">High</span>
              <span className="ml-auto text-white/15 text-xs">···</span>
            </div>
            <p className="text-[12px] text-white/65 leading-relaxed mb-2.5">Implement new features according to project requirements</p>
            <div className="flex items-center gap-3 text-[10px] text-white/25">
              <span>⏱ Apr 9</span>
              <span>📎 2</span>
              <span>💬 1</span>
              <div className="ml-auto flex -space-x-1.5">
                {['from-blue-400 to-cyan-400', 'from-amber-400 to-orange-400'].map((g, i) => (
                  <div key={i} className={`w-5 h-5 rounded-full bg-gradient-to-br ${g} border-2 border-[#18191d]`} />
                ))}
              </div>
            </div>
          </div>

          {/* Medium priority task */}
          <div className="p-3.5 rounded-xl bg-[#18191d] border border-white/[0.06]">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-orange-500/20 text-orange-400">Medium</span>
              <span className="ml-auto text-white/15 text-xs">···</span>
            </div>
            <p className="text-[12px] text-white/65 leading-relaxed mb-2.5">Code Review & MVP Testing</p>
            <div className="flex items-center gap-3 text-[10px] text-white/25">
              <span>⏱ Apr 18</span>
              <span>📎 12</span>
              <div className="ml-auto flex -space-x-1.5">
                {['from-violet-400 to-purple-400', 'from-emerald-400 to-teal-400'].map((g, i) => (
                  <div key={i} className={`w-5 h-5 rounded-full bg-gradient-to-br ${g} border-2 border-[#18191d]`} />
                ))}
              </div>
            </div>
          </div>

          {/* Low priority — partially visible */}
          <div className="p-3 rounded-xl bg-[#18191d] border border-white/[0.06] opacity-50">
            <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-emerald-500/20 text-emerald-400">Low</span>
          </div>
        </div>

        {/* Right edge — Create New Task (partially cut off) */}
        <div className="w-[80px] shrink-0 opacity-50 pt-6">
          <div className="p-2.5 rounded-l-xl bg-[#18191d] border border-white/[0.06] border-r-0">
            <div className="text-[10px] text-white/40 font-medium mb-2">Create New Ta...</div>
            <div className="text-[9px] text-white/20 mb-3">What is the task?</div>
            <div className="h-2 w-full rounded bg-white/[0.04]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TIME BLOCKING MOCKUP — Calendar with meeting popover
═══════════════════════════════════════════════════════════════ */
function TimeBlockingMockup() {
  return (
    <div className="relative w-full h-full bg-[#0c0d10] rounded-xl overflow-hidden">
      {/* Warm glow top */}
      <div className="absolute -top-10 left-1/4 w-48 h-40 bg-gradient-to-b from-amber-600/20 via-orange-500/8 to-transparent blur-[50px] pointer-events-none" />

      <div className="relative z-10 flex h-full overflow-hidden">
        {/* Time column */}
        <div className="w-14 shrink-0 pt-12 pl-2.5">
          {['9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM'].map((t) => (
            <div key={t} className="h-10 text-[9px] text-white/20 flex items-start">{t}</div>
          ))}
        </div>

        {/* Calendar body with grid lines */}
        <div className="flex-1 relative pt-12 border-l border-white/[0.04]">
          {/* Horizontal grid lines */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="absolute inset-x-0 border-t border-white/[0.04]" style={{ top: `${48 + i * 40}px` }} />
          ))}

          {/* Design meeting block — main event */}
          <div className="absolute left-3 right-[55%] rounded-lg bg-blue-500/15 border border-blue-400/20 p-0" style={{ top: '128px', height: '80px' }}>
            {/* Meeting detail popover */}
            <div className="absolute -top-2 left-0 w-[200px] rounded-xl bg-[#1a1b20] border border-white/[0.08] shadow-2xl shadow-black/60 z-20 p-4">
              <h4 className="text-[13px] text-white/85 font-light mb-2">Design meeting</h4>
              <div className="text-[11px] text-white/40 mb-1">03:00 - 04:00 pm</div>
              <div className="text-[10px] text-white/25 mb-3">Weekly on Monday</div>
              <p className="text-[11px] text-white/40 mb-3 leading-relaxed">Weekly review and refinement of project prototypes.</p>
              <button className="px-3 py-1.5 rounded-lg bg-blue-500/20 border border-blue-400/20 text-[11px] text-blue-400 font-medium mb-3">+ Join Meeting</button>
              <div className="flex items-center gap-3 text-[10px] text-white/25 mb-2">
                <span>🔔 10 minutes before</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-white/25 mb-3">
                <span>👤 8 guests</span>
                <div className="flex -space-x-1.5 ml-1">
                  {['from-blue-400 to-cyan-400', 'from-violet-400 to-purple-400', 'from-amber-400 to-orange-400', 'from-emerald-400 to-teal-400'].map((g, i) => (
                    <div key={i} className={`w-4 h-4 rounded-full bg-gradient-to-br ${g} border border-[#1a1b20]`} />
                  ))}
                  <div className="w-4 h-4 rounded-full bg-white/10 border border-[#1a1b20] flex items-center justify-center text-[6px] text-white/40">+5</div>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-white/[0.06]">
                <span className="text-[10px] text-white/30">Going?</span>
                {['Yes', 'No', 'Maybe'].map((opt) => (
                  <button key={opt} className="px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[9px] text-white/35 hover:bg-white/[0.08] transition-colors">{opt}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Second meeting block */}
          <div className="absolute left-[52%] right-3 rounded-lg bg-rose-500/10 border border-rose-400/15 p-2.5" style={{ top: '88px', height: '60px' }}>
            <div className="text-[10px] text-white/50 font-medium">Discuss detailed project plans outlining tasks</div>
            <div className="text-[9px] text-white/25 mt-1">11:30 – 01:00 pm</div>
            <div className="flex -space-x-1 mt-1.5">
              {['from-rose-400 to-pink-400', 'from-sky-400 to-blue-400'].map((g, i) => (
                <div key={i} className={`w-3.5 h-3.5 rounded-full bg-gradient-to-br ${g} border border-[#0c0d10]`} />
              ))}
              <div className="w-3.5 h-3.5 rounded-full bg-white/10 border border-[#0c0d10] flex items-center justify-center text-[5px] text-white/30">+2</div>
            </div>
          </div>

          {/* Bottom blurred area hint */}
          <div className="absolute bottom-0 left-[52%] right-3 opacity-30 blur-[1px]">
            <div className="p-2 rounded-t-lg bg-white/[0.03] border border-white/[0.04] border-b-0">
              <div className="text-[9px] text-white/30">Design meeting</div>
              <div className="flex -space-x-1 mt-1">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-violet-400 to-purple-400 border border-[#0c0d10]" />
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-amber-400 to-orange-400 border border-[#0c0d10]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   NOTIFICATIONS MOCKUP — Concentric rings with bell icon
═══════════════════════════════════════════════════════════════ */
function NotificationsMockup() {
  return (
    <div className="relative w-full h-full bg-[#0c0d10] rounded-xl overflow-hidden flex items-center justify-center">
      {/* Large amber/orange orbital rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Outer ring */}
        <div className="absolute w-[280px] h-[280px] rounded-full border border-amber-500/10" />
        {/* Mid ring */}
        <div className="absolute w-[210px] h-[210px] rounded-full border border-amber-500/15">
          {/* Dotted pattern overlay */}
          <div className="absolute inset-0 rounded-full opacity-20"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '8px 8px',
            }}
          />
        </div>
        {/* Inner ring */}
        <div className="absolute w-[140px] h-[140px] rounded-full border border-amber-400/20" />
        {/* Core ring */}
        <div className="absolute w-[80px] h-[80px] rounded-full border border-amber-400/30" />

        {/* Warm glow behind rings */}
        <div className="absolute w-[200px] h-[200px] rounded-full bg-gradient-to-br from-amber-500/20 via-orange-500/15 to-amber-600/10 blur-[40px]" />
        <div className="absolute w-[120px] h-[120px] rounded-full bg-gradient-to-br from-amber-400/15 via-orange-400/10 to-transparent blur-[25px]" />
      </div>

      {/* Bell icon center */}
      <div className="relative z-10">
        <div className="w-16 h-16 rounded-full bg-[#1a1b20] border border-white/[0.08] flex items-center justify-center shadow-2xl shadow-black/50">
          <svg className="w-7 h-7 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
          </svg>
        </div>
        {/* Badge */}
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-[9px] text-white font-bold shadow-lg shadow-red-500/30">23</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FEATURE CARDS DATA
═══════════════════════════════════════════════════════════════ */
const features = [
  {
    title: 'Keyboard shortcuts.',
    desc: 'Work efficiently with instant access to common actions.',
    Mockup: KeyboardShortcutsMockup,
  },
  {
    title: 'Team Planner.',
    desc: 'Keep track of the bigger picture by viewing all individual tasks in one centralized team calendar.',
    Mockup: TeamPlannerMockup,
  },
  {
    title: 'Time-blocking.',
    desc: 'Transform daily tasks into structured time blocks for focused productivity.',
    Mockup: TimeBlockingMockup,
  },
  {
    title: 'Notifications.',
    desc: 'Keep up to date with any changes by receiving instant notifications.',
    Mockup: NotificationsMockup,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function ProductivitySection() {
  return (
    <section className="bg-black section-padding">
      <div className="section-inner">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-light tracking-tight text-white mb-3 sm:mb-5 leading-[1.05]">
            Unmatched productivity
          </h2>
          <p className="text-xs sm:text-base md:text-lg text-white/50 max-w-2xl leading-relaxed">
            Huly is a process, project, time, and knowledge management platform that provides amazing collaboration opportunities for developers and product teams alike.
          </p>
        </motion.div>

        {/* Feature Grid — top: 2 equal cols, bottom: 60/40 split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
          {features.slice(0, 2).map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              whileHover={{ y: -8, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              className="rounded-2xl overflow-hidden bg-[#111113] group cursor-pointer transition-shadow duration-500 border border-white/[0.04] hover:border-white/[0.12] hover:shadow-[0_20px_50px_-10px_rgba(255,255,255,0.06)]"
            >
              {/* Mockup area */}
              <div className="h-[220px] sm:h-[280px] md:h-[320px] relative transition-transform duration-700 ease-out group-hover:scale-105">
                <feature.Mockup />
              </div>
              {/* Text below */}
              <div className="px-5 sm:px-6 py-4 sm:py-5 bg-[#0a0a0c] border-t border-white/[0.04]">
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                  <span className="text-white font-semibold">{feature.title}</span>{' '}
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom row — asymmetric */}
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-4 sm:gap-5">
          {features.slice(2).map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i + 2}
              initial="hidden"
              whileInView="visible"
              whileHover={{ y: -8, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              className="rounded-2xl overflow-hidden bg-[#111113] group cursor-pointer transition-shadow duration-500 border border-white/[0.04] hover:border-white/[0.12] hover:shadow-[0_20px_50px_-10px_rgba(255,255,255,0.06)]"
            >
              <div className={`${i === 0 ? 'h-[240px] sm:h-[300px] md:h-[340px]' : 'h-[220px] sm:h-[280px] md:h-[320px]'} relative transition-transform duration-700 ease-out group-hover:scale-105`}>
                <feature.Mockup />
              </div>
              <div className="px-5 sm:px-6 py-4 sm:py-5 bg-[#0a0a0c] border-t border-white/[0.04] h-full">
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                  <span className="text-white font-semibold">{feature.title}</span>{' '}
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
