import React from 'react';
import { motion } from 'framer-motion';

const issues = [
  { action: 'Feature Request: Document analysis', id: '#5054', time: '1 minute ago', author: 'aonnikov', type: 'bug', typeColor: 'bg-red-500/10 text-red-400 border border-red-500/20' },
  { action: 'Store markup as ProseMirror JSON instead of HTML', id: '#5058', time: '3 hours ago', author: 'aonnikov', type: 'enhancement', typeColor: 'bg-blue-500/10 text-blue-400 border border-blue-500/20' },
  { action: 'Improve inbox groupping', id: '#5052', time: '8 hours ago', author: 'aonnikov', type: 'enhancement', typeColor: 'bg-blue-500/10 text-blue-400 border border-blue-500/20' },
  { action: 'Storage adapter configuration', id: '#5049', time: '12 hours ago', author: 'haiodo', type: 'enhancement', typeColor: 'bg-blue-500/10 text-blue-400 border border-blue-500/20' },
  { action: 'Enforce translation rules for asset plugins', id: '#5048', time: '12 hours ago', author: 'haiodo', type: 'enhancement', typeColor: 'bg-blue-500/10 text-blue-400 border border-blue-500/20' },
  { action: 'BUG > Copy URL link does not work in this button (copy)', id: '#5038', time: '3 days ago', author: 'lexivi0re', type: 'bug', typeColor: 'bg-red-500/10 text-red-400 border border-red-500/20' },
  { action: 'Collaborative doc branching infrastructure', id: '#5037', time: '3 days ago', author: 'aonnikov', type: 'enhancement', typeColor: 'bg-blue-500/10 text-blue-400 border border-blue-500/20' }
];

const gitFeatures = [
  { 
    title: 'Two-way synchronization', 
    desc: 'Integrate your task tracker with GitHub to sync changes instantly.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
        <path d="M16 4h2a2 2 0 0 1 2 2v14M8 20H6a2 2 0 0 1-2-2V4" stroke="#1E90FF" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M12 1L16 4L12 7M12 23L8 20L12 17" fill="#1E90FF"/>
      </svg>
    )
  },
  { 
    title: 'Private tasks', 
    desc: 'Integration and management of multiple data repositories effectively.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8">
        <circle cx="6" cy="6" r="2.5" fill="#1E90FF" opacity="0.6"/>
        <circle cx="12" cy="6" r="2.5" fill="#1E90FF" opacity="0.8"/>
        <circle cx="18" cy="6" r="2.5" fill="#1E90FF" />
        <circle cx="6" cy="12" r="2.5" fill="#1E90FF" opacity="0.8"/>
        <circle cx="12" cy="12" r="2.5" fill="#1E90FF" opacity="0.4"/>
        <circle cx="18" cy="12" r="2.5" fill="#1E90FF" opacity="0.8"/>
        <circle cx="6" cy="18" r="2.5" fill="#1E90FF" />
        <circle cx="12" cy="18" r="2.5" fill="#1E90FF" opacity="0.8"/>
        <circle cx="18" cy="18" r="2.5" fill="#1E90FF" opacity="0.6"/>
      </svg>
    )
  },
  { 
    title: 'Multiple repositories', 
    desc: 'Organize multiple projects for more effective planning and collaboration.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
        <path d="M3 8L12 3L21 8L12 13L3 8Z" fill="#1E90FF" fillOpacity="0.4" stroke="#1E90FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 13L12 18L21 13" stroke="#1E90FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 18L12 23L21 18" stroke="#1E90FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  { 
    title: 'Milestone migration', 
    desc: 'Seamless migration of key project milestones between repositories.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#1E90FF" strokeWidth="2" strokeOpacity="0.5"/>
        <path d="M15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5L15.5 8.5Z" fill="#1E90FF"/>
      </svg>
    )
  },
  { 
    title: 'Track progress', 
    desc: 'Keep track of GitHub contributions and changes within your workspace.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
        <path d="M12 2L2 7l10 5l10-5L12 2z" fill="#1E90FF" fillOpacity="0.4"/>
        <path d="M2 12l10 5l10-5" stroke="#1E90FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17l10 5l10-5" stroke="#1E90FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  { 
    title: 'Advanced filtering', 
    desc: 'Precise project data search with advanced filtering capabilities.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="1" fill="#1E90FF"/>
        <rect x="14" y="3" width="7" height="7" rx="1" fill="#1E90FF" fillOpacity="0.4"/>
        <rect x="3" y="14" width="7" height="7" rx="1" fill="#1E90FF" fillOpacity="0.4"/>
        <rect x="14" y="14" width="7" height="7" rx="1" fill="#1E90FF" fillOpacity="0.4"/>
      </svg>
    )
  },
];

export default function GitHubSection() {
  return (
    <section className="section-dark section-padding relative overflow-hidden" id="github-section">
      
      {/* SVG Smoke Filter Definition */}
      <svg className="hidden">
        <filter id="sharp-smoke">
          <feTurbulence type="fractalNoise" baseFrequency="0.015 0.05" numOctaves="4" seed="5" result="noise" />
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 15 -5" in="noise" result="coloredNoise" />
          <feComposite operator="in" in="SourceGraphic" in2="coloredNoise" />
        </filter>
      </svg>

      {/* Sharp smoky effect covering the background */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40 mix-blend-screen" style={{ filter: 'url(#sharp-smoke)', backgroundColor: 'rgba(255,255,255,0.1)' }}></div>

      {/* High-tech breathing dot grid */}
      <motion.div 
        whileInView={{ opacity: [0.5, 0.2, 0.5] }}
        viewport={{ once: false, amount: 0 }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
        }}
      />

      {/* Cloud/Nebula layer */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
         {/* Orange top-left */}
         <motion.div 
           whileInView={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
           viewport={{ once: false, amount: 0 }}
           transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
           className="absolute top-[-10%] left-[-10%] w-[900px] h-[900px] bg-gradient-to-br from-[#FF4500]/50 to-[#ff8c00]/20 blur-[160px] rounded-full mix-blend-screen" 
         />
         {/* Blue bottom-right */}
         <motion.div 
           whileInView={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
           viewport={{ once: false, amount: 0 }}
           transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
           className="absolute bottom-[-10%] right-[-10%] w-[900px] h-[900px] bg-gradient-to-tl from-[#0070FF]/50 to-[#00ffff]/20 blur-[160px] rounded-full mix-blend-screen" 
         />
      </div>

      <div className="section-inner relative z-10 max-w-[1200px] mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="heading-xl text-white mb-4 sm:mb-6">
            Sync with GitHub.<br />
            <span className="text-white/40">Both ways.</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/40 max-w-2xl mx-auto leading-relaxed">
            Manage your tasks efficiently with Huly's bidirectional GitHub synchronization. Use Huly as an advanced front-end for GitHub Issues and GitHub Projects.
          </p>
        </motion.div>

        {/* ── GitHub Mockup Window ── */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative max-w-5xl mx-4 lg:mx-auto mb-20 sm:mb-28 p-[2px] rounded-xl z-20"
        >
           {/* Revolving animated lightning background around the mockup */}
           <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none blur-[4px]">
              <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                 className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[250%] h-[250%] bg-[conic-gradient(from_0deg,transparent_0%,transparent_30%,#FF4500_40%,#00ffff_50%,#1e90ff_60%,transparent_70%)]"
              />
           </div>
           
           {/* Static glowing border rim effect */}
           <div className="absolute inset-0 rounded-xl border border-white/10 pointer-events-none" />

           <div className="relative bg-[#0d0e12] rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col font-sans">
              
              {/* Window Header */}
              <div className="bg-[#161b22] px-4 py-3 pb-0 border-b border-[#30363d] flex flex-col gap-3">
                 <div className="flex items-center justify-between w-full h-8">
                    {/* Left: Window Controls & Repo info */}
                    <div className="flex items-center gap-3">
                       {/* Hamburger icon (mobile style menu) */}
                       <div className="w-8 h-8 rounded-md bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer">
                          <svg className="w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                       </div>
                       
                       {/* GitHub logo & Repo name */}
                       <div className="flex items-center gap-2 cursor-pointer hover:bg-white/5 py-1 px-2 rounded-md">
                          <svg className="w-5 h-5 text-white/80" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" /></svg>
                          <span className="text-[#8b949e] text-sm">acme-project</span>
                          <span className="text-[#8b949e] text-sm">/</span>
                          <span className="text-white text-sm font-semibold">database-api</span>
                       </div>
                    </div>

                    {/* Right: Search + Quick Tools + Avatar */}
                    <div className="flex items-center gap-3">
                       {/* Search box */}
                       <div className="hidden sm:flex items-center bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-1 w-64 h-8 justify-between cursor-text">
                          <div className="flex items-center gap-2">
                             <svg className="w-3.5 h-3.5 text-[#8b949e]" fill="currentColor" viewBox="0 0 16 16"><path fillRule="evenodd" d="M11.5 7a4.499 4.499 0 11-8.998 0A4.499 4.499 0 0111.5 7zm-.82 4.74a6 6 0 111.06-1.06l3.04 3.04a.75.75 0 11-1.06 1.06l-3.04-3.04z" /></svg>
                             <span className="text-[#8b949e] text-xs">Type <kbd className="border border-[#30363d] px-1 rounded bg-[#21262d] text-[#c9d1d9] mx-0.5"> / </kbd> to search</span>
                          </div>
                       </div>
                       {/* Right Action Icons */}
                       <div className="flex items-center gap-1.5 border border-[#30363d] rounded-md h-8 px-1">
                          <button className="text-[#8b949e] hover:text-[#c9d1d9] p-1"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg></button>
                       </div>
                       <button className="text-[#8b949e] hover:text-[#c9d1d9] w-8 h-8 rounded-md border border-[#30363d] flex items-center justify-center">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                       </button>
                       {/* Avatar */}
                       <div className="w-7 h-7 rounded-full bg-cover overflow-hidden ml-1 border border-[#30363d]">
                          <img src="https://i.pravatar.cc/100?img=33" alt="avatar" />
                       </div>
                    </div>
                 </div>

                 {/* Under-header Nav tabs */}
                 <div className="flex items-end gap-5 w-full mt-2 overflow-x-auto custom-scrollbar">
                    <div className="flex items-center gap-2 pb-2 text-[#8b949e] text-sm cursor-pointer hover:text-white border-b-2 border-transparent hover:border-[#8b949e] transition-colors whitespace-nowrap">
                       <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor"><path fillRule="evenodd" d="M4.72 3.22a.75.75 0 011.06 1.06L2.06 8l3.72 3.72a.75.75 0 11-1.06 1.06L.47 8.53a.75.75 0 010-1.06l4.25-4.25zm6.56 0a.75.75 0 10-1.06 1.06L13.94 8l-3.72 3.72a.75.75 0 101.06 1.06l4.25-4.25a.75.75 0 000-1.06l-4.25-4.25z"/></svg>
                       Code
                    </div>
                    <div className="flex items-center gap-2 pb-2 text-white text-sm font-semibold border-b-2 border-[#f78166] whitespace-nowrap">
                       <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor"><path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" /><path fillRule="evenodd" d="M8 0a8 8 0 100 16A8 8 0 008 0zM1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0z" /></svg>
                       Issues <span className="bg-[#30363d]/70 text-[#c9d1d9] text-[11px] py-0.5 px-1.5 rounded-full font-medium ml-1">140</span>
                    </div>
                    <div className="flex items-center gap-2 pb-2 text-[#8b949e] text-sm cursor-pointer hover:text-white border-b-2 border-transparent hover:border-[#8b949e] transition-colors whitespace-nowrap">
                       <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor"><path fillRule="evenodd" d="M7.177 3.073L9.573.677A.25.25 0 0110 .854v4.792a.25.25 0 01-.427.177L7.177 3.427a.25.25 0 010-.354zM3.75 2.5a.75.75 0 100 1.5.75.75 0 000-1.5zm-2.25.75a2.25 2.25 0 113 2.122v5.256a2.25 2.25 0 11-1.5 0V5.372A2.25 2.25 0 011.5 3.25zM11 2.5h-1V4h1a1.5 1.5 0 011.5 1.5v5.628a2.25 2.25 0 11-1.5 0V5.5a.5.5 0 00-.5-.5h-1v1.5a.25.25 0 01-.427.177L6.673 8.273a.25.25 0 010-.354l2.396-2.396A.25.25 0 019.5 5.7V4h1.5a2.5 2.5 0 012.5 2.5v5.628a2.25 2.25 0 11-1.5 0V6.5A1.5 1.5 0 0011 5zM13.25 12a.75.75 0 100 1.5.75.75 0 000-1.5z"></path></svg>
                       Pull requests <span className="bg-[#30363d]/70 text-[#c9d1d9] text-[11px] py-0.5 px-1.5 rounded-full font-medium ml-1">21</span>
                    </div>
                    <div className="flex items-center gap-2 pb-2 text-[#8b949e] text-sm cursor-pointer hover:text-white border-b-2 border-transparent hover:border-[#8b949e] transition-colors whitespace-nowrap">
                       <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor"><path fillRule="evenodd" d="M1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0zM8 0a8 8 0 100 16A8 8 0 008 0zM6.379 5.227A.25.25 0 006 5.442v5.117a.25.25 0 00.379.196l4.261-2.558a.25.25 0 000-.414l-4.26-2.556z"></path></svg>
                       Actions
                    </div>
                    <div className="flex items-center gap-2 pb-2 text-[#8b949e] text-sm cursor-pointer hover:text-white border-b-2 border-transparent hover:border-[#8b949e] transition-colors whitespace-nowrap">
                       <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor"><path fillRule="evenodd" d="M3 1.75C3 .784 3.784 0 4.75 0h6.5C12.216 0 13 .784 13 1.75v12.5A1.75 1.75 0 0111.25 16h-6.5A1.75 1.75 0 013 14.25V1.75zM4.75 1.5a.25.25 0 00-.25.25v12.5c0 .138.112.25.25.25h6.5a.25.25 0 00.25-.25V1.75a.25.25 0 00-.25-.25h-6.5zm.5 3h5.5a.75.75 0 010 1.5h-5.5a.75.75 0 010-1.5zm0 3h5.5a.75.75 0 010 1.5h-5.5a.75.75 0 010-1.5z"></path></svg>
                       Wiki
                    </div>
                    <div className="flex items-center gap-2 pb-2 text-[#8b949e] text-sm cursor-pointer hover:text-white border-b-2 border-transparent hover:border-[#8b949e] transition-colors whitespace-nowrap">
                       <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor"><path fillRule="evenodd" d="M8 0a8 8 0 100 16A8 8 0 008 0zm.012 1.503a6.5 6.5 0 11-3.69 11.83 2 2 0 001.378-1.833V10h1.5a.75.75 0 100-1.5H5.701V7h5.05a1.25 1.25 0 100-2.5h-2.5a.75.75 0 000 1.5h2.5a.25.25 0 110 .5H4.201V8h2.999v1.5H5.666v1.986a.5.5 0 01-.5.5h-.45A6.5 6.5 0 018.012 1.5z"></path></svg>
                       Security
                    </div>
                    <div className="flex items-center gap-2 pb-2 text-[#8b949e] text-sm cursor-pointer hover:text-white border-b-2 border-transparent hover:border-[#8b949e] transition-colors whitespace-nowrap">
                       <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor"><path fillRule="evenodd" d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8zm6.5-.25A.75.75 0 017.25 7h1a.75.75 0 01.75.75v2.75h.25a.75.75 0 010 1.5h-2a.75.75 0 010-1.5h.25v-2h-.25a.75.75 0 01-.75-.75zM8 6a1 1 0 100-2 1 1 0 000 2z"></path></svg>
                       Insights
                    </div>
                 </div>
              </div>

              {/* Rows List (Issues) */}
              <div className="bg-[#0d1117] flex-1 min-h-[350px]">
                 {issues.map((issue, idx) => (
                    <div key={idx} className="flex gap-3 px-4 py-3 border-b border-[#21262d] hover:bg-[#161b22] cursor-pointer transition-colors group">
                       <div className="pt-0.5 shrink-0">
                          {/* Circle check/issue icon */}
                          {issue.type === 'bug' ? (
                             <svg className="w-4 h-4 text-green-500/80" fill="none" viewBox="0 0 16 16"><path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14zm0 0V8m0 0H4.5" /></svg>
                          ) : (
                             <svg className="w-4 h-4 text-green-500" viewBox="0 0 16 16" fill="currentColor"><path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" /><path fillRule="evenodd" d="M8 0a8 8 0 100 16A8 8 0 008 0zM1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0z" /></svg>
                          )}
                       </div>
                       <div className="flex flex-col min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                             <a href="#" className="font-semibold text-[15px] text-[#e6edf3] group-hover:text-blue-400 transition-colors leading-snug">
                                {issue.action}
                             </a>
                             <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium leading-none ${issue.typeColor}`}>
                                {issue.type}
                             </span>
                          </div>
                          <div className="text-xs text-[#8b949e] mt-1 space-x-1">
                             <span>{issue.id}</span>
                             <span>opened {issue.time} by {issue.author}</span>
                          </div>
                       </div>
                    </div>
                 ))}
                 <div className="flex gap-3 px-4 py-3 opacity-40 select-none">
                     <div className="w-4 h-4" />
                     <div className="h-4 w-48 bg-[#30363d] rounded" />
                 </div>
              </div>
           </div>
        </motion.div>

        {/* ── Feature Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 max-w-4xl mx-auto px-6 lg:px-0">
          {gitFeatures.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="flex flex-col text-left group cursor-default"
            >
              <div className="mb-4">
                 {feature.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-2 group-hover:text-blue-400 transition-colors duration-300">
                 {feature.title}
              </h3>
              <p className="text-sm text-white/40 leading-relaxed font-medium">
                 {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
