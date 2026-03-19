import React from 'react';
import { motion } from 'framer-motion';

// A detailed dark UI dashboard mockup — SOLID opaque, no glass effects
// The light beam hits from the right side, and water-like energy flows down the edges
export default function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.94, rotateX: 15 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      transition={{ duration: 1.4, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative w-full max-w-[1150px] mx-auto perspective-1000"
    >
      <motion.div 
        whileHover={{ scale: 1.01, rotateX: 2, y: -5 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* ═══ BEAM IMPACT — cinematic light column striking the dashboard ═══ */}

      {/* CENTRAL IMPACT FLASH — blinding flash at beam contact point */}
      <div className="absolute -top-28 right-[20%] w-[200px] h-44 bg-gradient-to-b from-white/50 via-blue-200/30 via-55% to-amber-400/10 blur-3xl pointer-events-none z-20 animate-pulse" style={{ animationDuration: '2.5s' }} />
      {/* Secondary flash halo */}
      <div className="absolute -top-16 right-[18%] w-[160px] h-28 bg-gradient-to-b from-white/25 via-amber-300/15 to-transparent blur-2xl pointer-events-none z-20" />

      {/* Wide ambient splash bloom from impact */}
      <div className="absolute -top-10 right-[5%] w-[70%] h-18 bg-gradient-to-l from-amber-400/25 via-orange-400/15 via-60% to-amber-500/5 blur-xl pointer-events-none z-10" />
      <div className="absolute -top-8 right-[25%] w-[40%] h-14 bg-gradient-to-r from-amber-400/12 via-orange-400/8 to-transparent blur-xl pointer-events-none z-10" />

      {/* Hot white-blue core glow at impact point */}
      <div className="absolute -top-5 right-[20%] w-[110px] h-[110px] rounded-full bg-white/18 blur-3xl pointer-events-none z-20" />
      <div className="absolute -top-3 right-[22%] w-[55px] h-[55px] rounded-full bg-amber-200/20 blur-xl pointer-events-none z-30" />
      {/* Warm amber haze around impact */}
      <div className="absolute -top-8 right-[15%] w-[180px] h-[80px] rounded-full bg-amber-500/8 blur-2xl pointer-events-none z-15" />

      {/* ═══ LUMINOUS FILM — molten light fanning across entire top surface like water on a flat plate ═══ */}

      {/* Base luminous film across the full top of the dashboard */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-amber-400/[0.06] via-orange-400/[0.03] to-transparent pointer-events-none z-10 rounded-t-2xl" />

      {/* Hotter film near impact center */}
      <div className="absolute top-0 right-[8%] w-[55%] h-24 bg-gradient-to-b from-white/[0.04] via-amber-300/[0.025] to-transparent pointer-events-none z-10 blur-sm" />

      {/* Warm amber film wash across the top */}
      <div className="absolute top-0 right-[3%] w-[65%] h-16 bg-gradient-to-b from-amber-500/[0.05] via-orange-500/[0.02] to-transparent pointer-events-none z-10 blur-md" />

      {/* Animated spreading light film — flows from impact outward */}
      <div className="absolute top-0 right-[15%] w-[35%] h-10 pointer-events-none z-20 overflow-hidden rounded-t-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/18 to-transparent" style={{ animation: 'shimmer 3s ease-in-out infinite' }} />
      </div>

      {/* ═══ RIVULETS — branching tendrils of light across the top edge ═══ */}

      {/* Left-flowing rivulets from impact */}
      <div className="absolute top-0 left-[3%] right-[28%] h-[2px] bg-gradient-to-l from-amber-400/45 via-orange-400/20 to-transparent pointer-events-none z-20" />
      <div className="absolute top-[3px] left-[8%] right-[33%] h-[1px] bg-gradient-to-l from-amber-300/30 via-orange-300/12 to-transparent pointer-events-none z-20" />
      <div className="absolute top-[6px] left-[15%] right-[40%] h-[1px] bg-gradient-to-l from-amber-400/18 via-orange-400/8 to-transparent pointer-events-none z-20" />
      <div className="absolute top-[10px] left-[20%] right-[45%] h-[1px] bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none z-20" />

      {/* Right-flowing rivulets */}
      <div className="absolute top-0 right-[3%] w-[22%] h-[2px] bg-gradient-to-r from-amber-400/55 via-white/30 to-orange-400/10 pointer-events-none z-20" />
      <div className="absolute top-[3px] right-[5%] w-[17%] h-[1px] bg-gradient-to-r from-amber-300/35 via-orange-300/15 to-transparent pointer-events-none z-20" />
      <div className="absolute top-[6px] right-[8%] w-[12%] h-[1px] bg-gradient-to-r from-amber-400/22 to-transparent pointer-events-none z-20" />
      <div className="absolute top-[10px] right-[6%] w-[8%] h-[1px] bg-gradient-to-r from-orange-400/12 to-transparent pointer-events-none z-20" />

      {/* ═══ TOP EDGE GLOW LINE — bright luminous edge where beam meets surface ═══ */}
      <div className="absolute inset-x-0 -top-[1px] h-[3px] z-20">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 from-5% via-amber-400/35 via-45% to-amber-400/65 to-80% rounded-t-2xl" />
        <div className="absolute right-[12%] w-[45%] h-full bg-white/30 blur-[2px] animate-pulse" style={{ animationDuration: '2s' }} />
      </div>

      {/* Secondary glow line for depth */}
      <div className="absolute inset-x-0 top-[2px] h-[1px] z-20">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent from-10% via-amber-400/15 via-50% to-orange-400/25 to-85%" />
      </div>

      {/* ═══ WATER FLOWING DOWN — energy cascading like liquid down the edges ═══ */}

      {/* Right edge — strong flow (beam hits here) */}
      <div className="absolute -top-[1px] right-0 w-[4px] h-full z-20">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-400/80 via-amber-500/40 via-40% to-orange-500/15" />
      </div>
      <div className="absolute top-0 right-0 w-36 h-[70%] bg-gradient-to-l from-amber-500/[0.08] to-transparent pointer-events-none z-10" />

      {/* Right drip streaks — multiple at varying lengths */}
      <div className="absolute top-0 right-1 w-[2px] h-[55%] bg-gradient-to-b from-amber-400/50 via-blue-400/20 via-50% to-transparent z-20" />
      <div className="absolute top-0 right-3 w-[1px] h-[45%] bg-gradient-to-b from-amber-400/35 via-blue-400/15 to-transparent z-20" />
      <div className="absolute top-0 right-6 w-[1px] h-[35%] bg-gradient-to-b from-amber-400/20 via-violet-400/8 to-transparent z-20" />
      <div className="absolute top-0 right-10 w-[1px] h-[28%] bg-gradient-to-b from-blue-400/15 to-transparent z-20" />
      <div className="absolute top-0 right-16 w-[1px] h-[20%] bg-gradient-to-b from-blue-400/10 to-transparent z-20" />
      <div className="absolute top-0 right-24 w-[1px] h-[14%] bg-gradient-to-b from-violet-400/8 to-transparent z-20" />

      {/* Left edge — weaker flow (energy spread from the right) */}
      <div className="absolute -top-[1px] left-0 w-[2px] h-[50%] z-20">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-400/20 via-orange-500/8 to-transparent" />
      </div>
      <div className="absolute top-0 left-0 w-16 h-[30%] bg-gradient-to-r from-amber-500/[0.04] to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 left-2 w-[1px] h-[22%] bg-gradient-to-b from-amber-400/15 to-transparent z-20" />
      <div className="absolute top-0 left-5 w-[1px] h-[15%] bg-gradient-to-b from-amber-400/10 to-transparent z-20" />
      <div className="absolute top-0 left-9 w-[1px] h-[10%] bg-gradient-to-b from-orange-400/8 to-transparent z-20" />

      {/* Warm inner glow where light pools on top surface */}
      <div className="absolute top-0 right-[10%] w-[50%] h-32 bg-gradient-to-b from-amber-500/[0.08] via-orange-400/[0.03] to-transparent pointer-events-none z-10 blur-md" />

      {/* ═══ DASHBOARD — SOLID OPAQUE, no glass effects ═══ */}
      <div className="relative rounded-t-2xl bg-[#0c0d10] border border-[#1a1b1f] border-b-0 overflow-hidden shadow-[0_-15px_60px_rgba(0,0,0,0.5),0_30px_80px_rgba(245,158,11,0.08)]">

        <div className="flex h-[320px] sm:h-[380px] md:h-[420px]">
          {/* ── Left Sidebar ── */}
          <div className="hidden md:flex w-[220px] shrink-0 flex-col border-r border-[#1a1b1f] bg-[#0a0b0e] p-4">
            {/* Logo area */}
            <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-3 px-1 mb-6 cursor-pointer">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)] border border-white/10">
                <span className="text-white font-black text-[12px] tracking-tighter">H</span>
              </div>
              <span className="text-white/90 font-bold text-[15px] tracking-tight">Huly Tracker</span>
            </motion.div>

            {/* Search bar */}
            <div className="group flex items-center gap-2 px-3 py-2.5 rounded-lg bg-[#111215] border border-[#1a1b1f] hover:border-[#2a2b30] hover:bg-[#15161a] transition-all cursor-text mb-4">
              <svg className="w-3.5 h-3.5 text-white/20 group-hover:text-white/40 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <span className="text-[11px] text-white/20 group-hover:text-white/40 transition-colors">Search anything...</span>
              <span className="ml-auto flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] text-white/40">⌘</span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] text-white/40">K</span>
              </span>
            </div>

            {/* Progress circle */}
            <div className="flex items-center flex-col justify-center mb-6 py-4 rounded-xl bg-gradient-to-b from-[#111215] to-transparent border border-[#1a1b1f]/50">
              <div className="relative w-16 h-16 mb-2">
                <svg className="w-full h-full -rotate-90 drop-shadow-[0_0_8px_rgba(245,158,11,0.2)]" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#1a1b1f" strokeWidth="2.5"/>
                  <motion.circle 
                    initial={{ strokeDashoffset: 88 }}
                    animate={{ strokeDashoffset: 38 }}
                    transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
                    cx="18" cy="18" r="14" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="88" strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center mt-0.5">
                    <span className="text-[13px] text-white/90 font-bold">56%</span>
                  </div>
                </div>
              </div>
              <span className="text-[9px] text-white/30 uppercase tracking-widest font-medium">Sprint Goal</span>
            </div>

            {/* Nav items */}
            <div className="space-y-1">
              {[
                { label: 'My Issues', active: true, icon: '○' },
                { label: 'Active Sprint', icon: '⚡' },
                { label: 'All Issues', icon: '▦' },
              ].map((item, i) => (
                <motion.div 
                  whileHover={{ x: 2 }}
                  key={i} 
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs cursor-pointer ${
                    item.active
                      ? 'bg-[#1a1b20] text-white shadow-sm border border-[#2a2b30]'
                      : 'text-white/40 hover:text-white/70 hover:bg-[#111215] border border-transparent'
                  } transition-colors`}
                >
                  <span className={`text-[11px] ${item.active ? 'text-amber-400' : 'text-white/30'}`}>{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 px-1">
              <div className="flex items-center justify-between mb-3 group cursor-pointer">
                <div className="text-[10px] text-white/20 uppercase tracking-widest font-semibold flex items-center gap-1.5 group-hover:text-white/40 transition-colors">
                  <span className="text-[8px] transition-transform group-hover:rotate-90">▶</span> PROJECTS
                </div>
                <span className="text-white/10 opacity-0 group-hover:opacity-100 hover:text-white/50 transition-all">+</span>
              </div>
              <div className="space-y-1">
                {[
                  { name: 'CRM Platform', color: 'bg-red-500', items: ['Issues', 'Sprints', 'Backlog'] },
                  { name: 'Marketing Web', color: 'bg-blue-500' },
                  { name: 'Next Framework', color: 'bg-emerald-500' },
                ].map((proj, i) => (
                  <div key={i}>
                    <motion.div whileHover={{ x: 2 }} className="group flex items-center gap-2.5 px-2 py-1.5 rounded-md text-[11px] text-white/40 hover:text-white/70 hover:bg-[#111215] cursor-pointer transition-colors">
                      <div className={`w-1.5 h-1.5 rounded-full ${proj.color} shadow-sm`} />
                      <span className="font-medium">{proj.name}</span>
                    </motion.div>
                    {proj.items && (
                      <div className="ml-5 mt-0.5 mb-2 relative space-y-0.5 before:content-[''] before:absolute before:left-[3px] before:top-1 before:bottom-2 before:w-px before:bg-[#1a1b1f]">
                        {proj.items.map((sub, j) => (
                          <motion.div 
                            whileHover={{ x: 2 }}
                            key={j} 
                            className={`flex items-center gap-2 pl-3 pr-2 py-1 rounded text-[10px] cursor-pointer hover:bg-[#111215] ${
                              j === 0 ? 'text-white/60 font-medium' : 'text-white/30 hover:text-white/50'
                            }`}
                          >
                            <span className="w-1 h-px bg-[#1a1b1f]" />
                            {sub}
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Main Content ── */}
          <div className="flex-1 flex flex-col min-w-0 bg-[#0c0d10]">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 px-4 sm:px-5 py-3 border-b border-[#1a1b1f] text-[10px] sm:text-[11px] overflow-x-auto hide-scrollbar [&::-webkit-scrollbar]:hidden">
              <span className="text-white/20 hover:text-white/40 cursor-pointer transition-colors whitespace-nowrap">Your projects</span>
              <span className="text-white/10 shrink-0">›</span>
              <span className="text-white/20 hover:text-white/40 cursor-pointer transition-colors whitespace-nowrap">CRM</span>
              <span className="text-white/10 shrink-0">›</span>
              <span className="text-blue-400/90 whitespace-nowrap">Issues</span>

              <div className="ml-auto pl-4 flex items-center gap-3 shrink-0">
                <div className="flex -space-x-1.5 hover:space-x-0.5 transition-all duration-300">
                  {['from-blue-400 to-cyan-400', 'from-violet-400 to-purple-400', 'from-amber-400 to-orange-400'].map((g, i) => (
                    <motion.div 
                      whileHover={{ y: -2, zIndex: 10 }}
                      key={i} 
                      className={`w-6 h-6 rounded-full bg-gradient-to-br ${g} border-2 border-[#0c0d10] text-[7px] text-white font-bold flex items-center justify-center cursor-pointer relative shadow-sm`}
                    >
                      {['AK', 'SM', 'JD'][i]}
                    </motion.div>
                  ))}
                </div>
                <motion.span whileHover={{ scale: 1.2, color: '#fff' }} className="text-white/20 hover:text-white/60 cursor-pointer transition-colors">⋮</motion.span>
              </div>
            </div>

            {/* Content header */}
            <div className="px-4 sm:px-5 pt-4 sm:pt-5 pb-3 sm:pb-4">
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500/20 to-blue-400/5 border border-blue-500/20 flex items-center justify-center shrink-0">
                  <span className="text-blue-400 text-lg">▣</span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white/90 leading-tight">Issues</h3>
                  <div className="text-[11px] text-white/40 mt-0.5">Manage and track project tasks</div>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-[11px] overflow-x-auto pb-1 hide-scrollbar [&::-webkit-scrollbar]:hidden">
                {['Kanban', 'List', 'Timeline'].map((view, i) => (
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    key={view} 
                    className={`px-3.5 py-1.5 rounded-lg border shrink-0 ${
                      i === 0 
                        ? 'bg-[#1a1b20] border-[#2a2b30] text-white/80 shadow-sm' 
                        : 'bg-transparent border-transparent text-white/40 hover:text-white/70 hover:bg-[#15161a]'
                    } transition-all`}
                  >
                    {i === 0 ? '▦ ' : ''}{view}
                  </motion.button>
                ))}
                <div className="ml-auto flex items-center gap-2 text-white/30 shrink-0">
                  <motion.div whileHover={{ scale: 1.05 }} className="px-2.5 py-1.5 rounded-lg bg-[#111215] border border-[#1a1b1f] text-[10px] cursor-pointer hover:border-[#2a2b30] hover:text-white/60 transition-all flex items-center gap-1.5">
                    <span className="opacity-50">🔽</span> Filter
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Kanban columns */}
            <div className="flex-1 px-4 sm:px-5 pb-4 flex gap-4 overflow-x-auto overflow-y-hidden snap-x snap-mandatory hide-scrollbar [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
              {[
                {
                  status: 'BACKLOG', count: 10, color: 'bg-red-500',
                  items: [{ title: 'Set up cluster monitoring', tags: [{ t: 'Low', c: 'bg-emerald-500/20 text-emerald-400' }, { t: 'DevOps', c: 'bg-red-500/20 text-red-400' }], progress: '12%', user: 'F' }]
                },
                {
                  status: 'TO DO', count: 24, color: 'bg-amber-500',
                  items: [{ title: 'Sales planning and monitoring of important transactions', tags: [{ t: 'Low', c: 'bg-emerald-500/20 text-emerald-400' }, { t: 'Sales', c: 'bg-blue-500/20 text-blue-400' }, { t: 'Marketing', c: 'bg-purple-500/20 text-purple-400' }], progress: '20%', user: 'F' }]
                },
                {
                  status: 'IN PROGRESS', count: 2, color: 'bg-blue-500',
                  items: [{ title: 'Find the respondents for the moderated testing', tags: [{ t: 'Medium', c: 'bg-amber-500/20 text-amber-400' }, { t: 'QA', c: 'bg-emerald-500/20 text-emerald-400' }], progress: '50%', user: 'F' }]
                },
              ].map((col) => (
                <div key={col.status} className="flex-1 min-w-[200px] sm:min-w-0 shrink-0 snap-center">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-2 h-2 rounded-full ${col.color}`} />
                    <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">{col.status}</span>
                    <span className="text-[9px] text-white/15">· {col.count}</span>
                    <motion.span whileHover={{ scale: 1.2, color: '#fff' }} className="ml-auto text-white/10 text-sm cursor-pointer">+</motion.span>
                  </div>
                  <div className="space-y-2.5">
                    {col.items.map((item, i) => (
                      <motion.div
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        key={i} 
                        className="p-3.5 rounded-xl bg-[#111215] border border-[#1e1f24] hover:border-[#2a2b30] hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all cursor-grab active:cursor-grabbing"
                      >
                        <p className="text-[12px] text-white/60 leading-relaxed mb-3">{item.title}</p>
                        <div className="flex items-center gap-1.5 flex-wrap mb-2.5">
                          {item.tags.map((tag) => (
                            <span key={tag.t} className={`px-2 py-0.5 rounded-md text-[9px] font-medium ${tag.c}`}>{tag.t}</span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="h-1 w-12 rounded-full bg-[#1a1b1f] overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: item.progress }}
                                transition={{ duration: 1, delay: 1.2 }}
                                className="h-full rounded-full bg-white/20" 
                              />
                            </div>
                            <span className="text-[9px] text-white/20">{item.progress}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-[8px] text-white/15 hover:text-white/30 transition-colors">⊙ Freelynk</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    {/* Add card button */}
                    <motion.div
                      whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.02)' }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center py-3 rounded-xl border border-dashed border-[#1e1f24] text-white/10 text-lg cursor-pointer hover:border-[#2a2b30] hover:text-white/20 transition-all"
                    >
                      +
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right Sidebar (Inbox) ── */}
          <div className="hidden lg:flex w-[260px] shrink-0 flex-col border-l border-[#1a1b1f] bg-[#0a0b0e]">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#1a1b1f]">
              <div className="flex items-center gap-2">
                <span className="text-[13px] text-white/90 font-semibold tracking-wide">Inbox</span>
                <span className="px-1.5 py-0.5 rounded-md bg-blue-500/20 text-blue-400 text-[9px] font-bold">2 NEW</span>
              </div>
              <motion.span whileHover={{ rotate: 90 }} className="text-white/20 text-xs cursor-pointer hover:text-white/60 transition-colors">✕</motion.span>
            </div>

            <div className="flex gap-1.5 px-4 pt-4 pb-3 border-b border-[#1a1b1f]/50">
              {['All', 'Mentions', 'Unread'].map((tab, i) => (
                <motion.button 
                  whileHover={{ y: -1 }}
                  whileTap={{ y: 0 }}
                  key={tab} 
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-colors ${
                    i === 0 
                      ? 'bg-gradient-to-b from-[#1a1b20] to-[#15161a] border border-[#2a2b30] text-white/90 shadow-sm' 
                      : 'bg-transparent text-white/30 hover:text-white/60 hover:bg-[#111215] border border-transparent'
                  }`}
                >
                  {tab}
                </motion.button>
              ))}
            </div>

            <div className="flex-1 px-3 space-y-1 overflow-y-auto hide-scrollbar [&::-webkit-scrollbar]:hidden pt-2 pb-4">
              {[
                { user: 'Elizabeth Reynolds', action: 'mentioned you in a comment', task: 'HR-120', time: '8 min ago', color: 'from-rose-400 to-pink-500' },
                { user: 'Sonya Wolf', action: 'assigned you to an issue', task: 'CR-443', time: '15 min ago', color: 'from-amber-400 to-orange-500' },
                { user: 'Kenny Osinski', action: 'left a review on PR', task: 'NP-11', time: '1 hour ago', color: 'from-blue-400 to-indigo-500' },
                { user: 'Alexey Zinoryev', action: 'changed status to In Review', task: 'DV-99', time: '3 hours ago', color: 'from-emerald-400 to-teal-500' },
                { user: 'Billy Christiansen', action: 'closed the issue', task: 'CR-440', time: '5 hours ago', color: 'from-violet-400 to-purple-500' },
                { user: 'Warren Thompson', action: 'added a new attachment', task: 'HR-118', time: '6 hours ago', color: 'from-sky-400 to-blue-500' },
              ].map((notif, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + (i * 0.1) }}
                  whileHover={{ scale: 1.02, x: -2 }}
                  key={i} 
                  className="flex gap-3 p-3 rounded-xl hover:bg-[#111215] border border-transparent hover:border-[#1a1b1f] hover:shadow-lg transition-all cursor-pointer group"
                >
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${notif.color} shrink-0 flex items-center justify-center text-[10px] text-white font-bold shadow-sm border border-white/10 group-hover:shadow-[0_0_12px_rgba(255,255,255,0.15)] transition-shadow`}>
                    {notif.user.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] text-white/50 leading-snug mb-1">
                      <span className="text-white/80 font-medium group-hover:text-white transition-colors">{notif.user}</span>{' '}
                      {notif.action} <span className="text-blue-400/80 font-medium">{notif.task}</span>
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] text-white/20 font-medium">{notif.time}</span>
                      {i < 2 && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 ml-auto shadow-[0_0_5px_rgba(59,130,246,0.5)]" />}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ BOTTOM EDGE GLOW — luminous line where dashboard meets the splash pool ═══ */}
      <div className="absolute inset-x-0 bottom-0 h-[3px] z-20">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 from-10% via-amber-500/50 via-60% to-orange-400/70 to-90% rounded-b-2xl" />
        <div className="absolute right-[8%] w-[55%] h-full bg-amber-400/30 blur-[2px] animate-pulse" style={{ animationDuration: '2.2s' }} />
      </div>
      {/* Secondary bottom glow line */}
      <div className="absolute inset-x-0 -bottom-[2px] h-[1px] z-20">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent from-5% via-orange-400/20 via-55% to-amber-500/40 to-90%" />
      </div>

      {/* ═══ BOTTOM SPLASH POOL — warm amber/orange energy pooling below the card ═══ */}

      {/* Wide ambient splash bloom beneath the card */}
      <div className="absolute -bottom-16 right-[5%] w-[75%] h-20 bg-gradient-to-b from-amber-500/20 via-orange-500/12 to-transparent blur-2xl pointer-events-none z-5" />
      <div className="absolute -bottom-10 right-[15%] w-[50%] h-14 bg-gradient-to-b from-amber-400/15 via-orange-400/8 to-transparent blur-xl pointer-events-none z-5" />

      {/* Hot core glow at bottom-right (beam energy flows down right side and pools) */}
      <div className="absolute -bottom-6 right-[10%] w-[120px] h-[80px] rounded-full bg-amber-500/15 blur-3xl pointer-events-none z-10" />
      <div className="absolute -bottom-4 right-[14%] w-[60px] h-[40px] rounded-full bg-orange-400/20 blur-xl pointer-events-none z-15" />

      {/* Secondary warm pool center-right */}
      <div className="absolute -bottom-12 right-[25%] w-[200px] h-[60px] bg-gradient-to-b from-amber-400/10 via-orange-500/6 to-transparent blur-2xl pointer-events-none z-5" />

      {/* Left-side faint warm reflection */}
      <div className="absolute -bottom-8 left-[5%] w-[30%] h-10 bg-gradient-to-b from-amber-600/6 via-orange-500/3 to-transparent blur-xl pointer-events-none z-5" />

      {/* ═══ BOTTOM DRIP STREAKS — liquid light cascading downward from bottom edge ═══ */}

      {/* Right-side drips (strongest — beam impact side) */}
      <div className="absolute bottom-0 right-[8%] w-[3px] h-[80px] bg-gradient-to-b from-amber-400/50 via-orange-500/25 via-60% to-transparent z-20" />
      <div className="absolute bottom-0 right-[12%] w-[2px] h-[65px] bg-gradient-to-b from-amber-400/40 via-orange-400/18 to-transparent z-20" />
      <div className="absolute bottom-0 right-[17%] w-[1px] h-[50px] bg-gradient-to-b from-amber-400/30 via-orange-400/12 to-transparent z-20" />
      <div className="absolute bottom-0 right-[23%] w-[1px] h-[40px] bg-gradient-to-b from-amber-500/20 via-orange-400/8 to-transparent z-20" />
      <div className="absolute bottom-0 right-[30%] w-[1px] h-[28px] bg-gradient-to-b from-amber-400/15 to-transparent z-20" />
      <div className="absolute bottom-0 right-[38%] w-[1px] h-[18px] bg-gradient-to-b from-orange-400/10 to-transparent z-20" />

      {/* Center drips (medium energy) */}
      <div className="absolute bottom-0 right-[45%] w-[2px] h-[35px] bg-gradient-to-b from-amber-400/20 via-orange-500/10 to-transparent z-20" />
      <div className="absolute bottom-0 right-[52%] w-[1px] h-[25px] bg-gradient-to-b from-amber-400/15 to-transparent z-20" />

      {/* Left drips (faint — energy dissipating) */}
      <div className="absolute bottom-0 left-[20%] w-[1px] h-[20px] bg-gradient-to-b from-amber-500/10 to-transparent z-20" />
      <div className="absolute bottom-0 left-[12%] w-[1px] h-[14px] bg-gradient-to-b from-orange-400/8 to-transparent z-20" />

      {/* ═══ BOTTOM RIGHT CORNER — concentrated splash pool (beam runs down right edge) ═══ */}
      <div className="absolute -bottom-3 right-0 w-[180px] h-[100px] bg-gradient-to-bl from-amber-500/15 via-orange-500/8 to-transparent blur-xl pointer-events-none z-10 rounded-bl-3xl" />

      {/* Right edge glow continuation below card */}
      <div className="absolute bottom-0 right-0 w-[4px] h-[60px] bg-gradient-to-b from-amber-400/60 via-orange-500/30 to-transparent z-20 translate-y-full" />
      <div className="absolute bottom-0 right-1 w-[2px] h-[45px] bg-gradient-to-b from-amber-400/35 via-orange-400/15 to-transparent z-20 translate-y-full" />
      <div className="absolute bottom-0 right-3 w-[1px] h-[30px] bg-gradient-to-b from-amber-400/20 to-transparent z-20 translate-y-full" />

      {/* ═══ BOTTOM SHIMMER — animated spreading light at the base ═══ */}
      <div className="absolute -bottom-4 right-[10%] w-[45%] h-6 pointer-events-none z-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent" style={{ animation: 'shimmer 4s ease-in-out infinite' }} />
      </div>

      {/* Warm ambient fill beneath the entire card */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-amber-900/[0.05] via-orange-900/[0.03] to-transparent pointer-events-none z-0 translate-y-1/2" />
      </motion.div>
    </motion.div>
  );
}
