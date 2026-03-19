import React from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, Video, UserPlus } from 'lucide-react';

const subFeatures = [
  {
    icon: LayoutGrid,
    title: 'Customize workspace',
    desc: 'Create your own offices and meeting rooms to suit your team\'s needs.',
    color: 'text-blue-500',
  },
  {
    icon: Video,
    title: 'Audio and video calls',
    desc: 'Collaborate efficiently and seamlessly with high quality virtual conferencing.',
    color: 'text-blue-500',
  },
  {
    icon: UserPlus,
    title: 'Invite guests',
    desc: 'Meet with guests without ever needing to leave your workspace.',
    color: 'text-blue-500',
  },
];

/* Virtual office room cards — frosted glass style */
function RoomCard({ name, subtitle, avatars, className = '' }) {
  return (
    <div className={`rounded-xl bg-white/40 backdrop-blur-md border border-white/60 shadow-lg shadow-blue-200/20 p-3 ${className}`}>
      <div className="text-[10px] text-black/25 mb-0.5">{subtitle}</div>
      <div className="text-[12px] text-black/50 font-medium mb-2">{name}</div>
      <div className="flex -space-x-1.5">
        {avatars.map((g, i) => (
          <div key={i} className={`w-5 h-5 rounded-full bg-gradient-to-br ${g} border-2 border-white/80`} />
        ))}
      </div>
    </div>
  );
}

export default function CollaborationSection() {
  return (
    <section className="relative bg-[#faffff] overflow-hidden px-4 sm:px-5 md:px-12 lg:px-20 py-20 sm:py-28 md:py-36 min-h-screen">
      
      {/* ═══ BACKGROUND: 3D Shelves & Water Wave/Sonar Ripples ═══ */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        {/* Dynamic Water Wave Ripples (Butterfly Effect) */}
        <div className="absolute left-[20%] top-[40%]">
          <motion.div 
            whileInView={{ scale: [0.8, 2], opacity: [0.6, 0] }}
            viewport={{ once: false, amount: 0 }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeOut" }}
            className="absolute rounded-full bg-blue-400 w-[300px] h-[300px] -ml-[150px] -mt-[150px] blur-[60px] mix-blend-multiply"
          />
          <motion.div 
            whileInView={{ scale: [0.8, 2.5], opacity: [0.4, 0] }}
            viewport={{ once: false, amount: 0 }}
            transition={{ repeat: Infinity, duration: 4, delay: 1, ease: "easeOut" }}
            className="absolute rounded-full bg-cyan-300 w-[200px] h-[200px] -ml-[100px] -mt-[100px] blur-[40px] mix-blend-multiply"
          />
        </div>

        <div className="absolute right-[20%] top-[60%]">
          <motion.div 
            whileInView={{ scale: [0.8, 2], opacity: [0.6, 0] }}
            viewport={{ once: false, amount: 0 }}
            transition={{ repeat: Infinity, duration: 4.5, delay: 2, ease: "easeOut" }}
            className="absolute rounded-full bg-blue-500 w-[250px] h-[250px] -ml-[125px] -mt-[125px] blur-[60px] mix-blend-multiply"
          />
          <motion.div 
            whileInView={{ scale: [0.8, 2.2], opacity: [0.4, 0] }}
            viewport={{ once: false, amount: 0 }}
            transition={{ repeat: Infinity, duration: 4.5, delay: 3, ease: "easeOut" }}
            className="absolute rounded-full bg-indigo-300 w-[180px] h-[180px] -ml-[90px] -mt-[90px] blur-[50px] mix-blend-multiply"
          />
        </div>

        {/* Thick White 3D Structure / Shelves overlaying the ripples */}
        <div className="absolute inset-0">
          {/* Main Horizontal Beams */}
          <div className="absolute top-[25%] left-0 right-[60%] h-4 bg-white shadow-[0_10px_20px_rgba(0,0,0,0.06),_inset_0_-2px_4px_rgba(0,0,0,0.05)] border-b border-gray-100/50" />
          <div className="absolute top-[25%] left-[65%] right-0 h-4 bg-white shadow-[0_10px_20px_rgba(0,0,0,0.06),_inset_0_-2px_4px_rgba(0,0,0,0.05)] border-b border-gray-100/50" />
          
          <div className="absolute top-[50%] left-0 right-0 h-4 bg-white shadow-[0_10px_20px_rgba(0,0,0,0.06),_inset_0_-2px_4px_rgba(0,0,0,0.05)] border-b border-gray-100/50" />
          
          <div className="absolute top-[75%] left-[20%] right-0 h-4 bg-white shadow-[0_10px_20px_rgba(0,0,0,0.06),_inset_0_-2px_4px_rgba(0,0,0,0.05)] border-b border-gray-100/50" />
          <div className="absolute top-[85%] left-0 right-[85%] h-4 bg-white shadow-[0_10px_20px_rgba(0,0,0,0.06),_inset_0_-2px_4px_rgba(0,0,0,0.05)] border-b border-gray-100/50" />

          {/* Vertical Columns */}
          <div className="absolute left-[15%] top-[10%] bottom-[25%] w-4 bg-white shadow-[10px_0_20px_rgba(0,0,0,0.05),_inset_-2px_0_4px_rgba(0,0,0,0.04)] border-r border-gray-100/50" />
          <div className="absolute left-[40%] top-0 bottom-[50%] w-4 bg-white shadow-[10px_0_20px_rgba(0,0,0,0.05),_inset_-2px_0_4px_rgba(0,0,0,0.04)] border-r border-gray-100/50" />
          <div className="absolute right-[25%] top-[25%] bottom-0 w-4 bg-white shadow-[-10px_0_20px_rgba(0,0,0,0.05),_inset_2px_0_4px_rgba(0,0,0,0.04)] border-l border-gray-100/50" />
          <div className="absolute right-[8%] top-[50%] bottom-[10%] w-4 bg-white shadow-[-10px_0_20px_rgba(0,0,0,0.05),_inset_2px_0_4px_rgba(0,0,0,0.04)] border-l border-gray-100/50" />
        </div>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto text-center flex flex-col items-center">
        {/* Header Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="mb-14 sm:mb-20 px-4"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#111111] mb-4 sm:mb-6 leading-[1.05]">
            Work together.<br />
            Like in the office.
          </h2>
          <p className="text-sm sm:text-base md:text-[17px] text-[#555] max-w-2xl mx-auto leading-relaxed">
            Create customized virtual office spaces for any department or event<br className="hidden md:block" /> with high quality audio and video conferencing.
          </p>
        </motion.div>

        {/* ═══ MAIN VISUAL — Central UI & Floating avatars ═══ */}
        <div className="relative w-full max-w-[850px] mb-12 sm:mb-16">
          
          {/* Virtual "Meeting Room" floating tokens (matching image) */}
          <motion.div whileInView={{ y: [0, -8, 0] }} viewport={{ once: false, amount: 0 }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }} className="absolute -left-[12%] top-[15%] hidden lg:flex flex-col items-center gap-1.5 opacity-90">
            <span className="text-[12px] text-blue-400 font-medium tracking-wide">●●●</span>
            <span className="text-sm text-white font-semibold drop-shadow-md">Meeting Room</span>
            <div className="flex -space-x-1.5 mt-1">
              {['from-amber-400 to-orange-500', 'from-blue-400 to-cyan-500', 'from-purple-400 to-pink-500'].map((g, i) => (
                <div key={i} className={`w-6 h-6 rounded-full bg-gradient-to-br ${g} border-2 border-white shadow-sm`} />
              ))}
            </div>
          </motion.div>

          <motion.div whileInView={{ y: [0, 8, 0] }} viewport={{ once: false, amount: 0 }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }} className="absolute -left-[10%] top-[65%] hidden lg:flex flex-col items-center gap-1.5 opacity-80">
            <span className="text-[9px] text-[#777] font-medium tracking-wider uppercase">Starts at 13:00 CET</span>
            <span className="text-base text-[#444] font-semibold drop-shadow-sm">Design Weekly</span>
            <div className="flex -space-x-1.5 mt-1">
              {['from-green-400 to-emerald-500', 'from-blue-400 to-indigo-500'].map((g, i) => (
                <div key={i} className={`w-5 h-5 rounded-full bg-gradient-to-br ${g} border-[1.5px] border-white shadow-sm`} />
              ))}
            </div>
          </motion.div>

          <motion.div whileInView={{ y: [0, -5, 0] }} viewport={{ once: false, amount: 0 }} transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 0.5 }} className="absolute -right-[8%] top-[10%] hidden lg:flex flex-col items-center gap-1.5 opacity-80">
            <span className="text-sm text-[#555] font-semibold drop-shadow-sm mb-1">Lounge</span>
            <div className="flex -space-x-1.5">
              {['from-amber-400 to-orange-500', 'from-red-400 to-rose-500'].map((g, i) => (
                <div key={i} className={`w-5 h-5 rounded-full bg-gradient-to-br ${g} border-[1.5px] border-white shadow-sm`} />
              ))}
            </div>
          </motion.div>
          
          <motion.div whileInView={{ y: [0, 6, 0] }} viewport={{ once: false, amount: 0 }} transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut', delay: 1.5 }} className="absolute -right-[10%] top-[70%] hidden lg:flex flex-col items-center gap-1.5 opacity-80">
            <span className="text-sm text-white font-semibold drop-shadow-md mb-1">All hands</span>
            <div className="flex -space-x-1.5">
              {['from-purple-400 to-indigo-500', 'from-cyan-400 to-blue-500'].map((g, i) => (
                <div key={i} className={`w-6 h-6 rounded-full bg-gradient-to-br ${g} border-2 border-white shadow-sm`} />
              ))}
            </div>
          </motion.div>

          <motion.div whileInView={{ y: [0, 4, 0] }} viewport={{ once: false, amount: 0 }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 2 }} className="absolute -left-[15%] -bottom-[20%] hidden lg:flex flex-col items-center gap-1.5 opacity-30">
            <span className="text-[9px] text-[#999] font-medium tracking-wider uppercase">Starts at 16:00 CET</span>
            <span className="text-base text-[#ccc] font-semibold">Office Hours</span>
            <div className="text-[#ccc] text-lg mt-1">+</div>
          </motion.div>

          {/* ═══ CENTRAL VIDEO CALL UI ═══ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative z-20 w-full rounded-2xl bg-white p-2 sm:p-3 shadow-[0_20px_70px_-10px_rgba(0,0,0,0.15),_0_0_0_1px_rgba(0,0,0,0.03)]"
          >
            <div className="relative rounded-xl overflow-hidden bg-[#eef2f5] aspect-[16/10] sm:aspect-[16/9] flex flex-col md:flex-row gap-2 max-h-[500px]">
              
              {/* Main Speaker View (Simulated Photo + Overlays) */}
              <div className="relative flex-1 rounded-lg overflow-hidden bg-[#d9e1e8]">
                {/* Simulated person in main view using CSS art */}
                <div className="absolute inset-0 flex items-end justify-center pb-0">
                  <div className="relative w-full h-full flex flex-col items-center justify-end overflow-hidden">
                    {/* Fake curly hair & face */}
                    <div className="w-[180px] md:w-[280px] h-[180px] md:h-[280px] bg-[#3a3532] rounded-[40%] absolute top-[15%] mix-blend-multiply blur-sm" />
                    <div className="w-[160px] md:w-[260px] h-[160px] md:h-[260px] bg-[#2d2925] rounded-[45%] absolute top-[12%] shadow-inner" />
                    <div className="w-[80px] md:w-[120px] h-[100px] md:h-[150px] bg-[#ab7b5c] rounded-b-[40%] rounded-t-[30%] absolute top-[30%] shadow-[inset_0_-20px_30px_rgba(0,0,0,0.3)] flex flex-col items-center">
                       {/* Eyes & mouth simplified */}
                       <div className="flex gap-6 md:gap-10 mt-10 md:mt-16">
                         <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-[#3a251c]" />
                         <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-[#3a251c]" />
                       </div>
                       <div className="w-4 h-6 md:w-6 md:h-10 rounded-full bg-[#5a382d] mt-6 md:mt-10" /> {/* Surprised mouth */}
                    </div>
                    {/* Shirt */}
                    <div className="w-[200px] md:w-[320px] h-[120px] md:h-[180px] bg-[#5a6570] rounded-t-[40%] absolute -bottom-10" />
                    <div className="w-[30px] md:w-[50px] h-[150px] absolute -bottom-5 left-[30%] bg-[#dca843] rounded-t-sm" />
                    <div className="w-[30px] md:w-[50px] h-[150px] absolute -bottom-5 right-[30%] bg-[#dca843] rounded-t-sm" />
                  </div>
                </div>

                {/* Overlays */}
                <div className="absolute top-4 left-4">
                  <div className="text-white font-semibold text-sm md:text-lg text-shadow-md">Onboarding Meeting</div>
                  <div className="text-white/80 text-xs flex items-center gap-2 mt-1">
                    <UserPlus size={14} /> 4 participants
                  </div>
                </div>

                {/* Main controls (bottom center) */}
                <div className="absolute bottom-4 inset-x-0 flex justify-center items-center gap-3">
                  {[
                    { icon: '🖥' },
                    { icon: '🎤' }
                  ].map((c, idx) => (
                    <button key={idx} className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-black/60 transition shadow-lg">
                      {c.icon}
                    </button>
                  ))}
                  
                  {/* End call btn */}
                  <button className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 transition shadow-[0_0_20px_rgba(239,68,68,0.5)]">
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>

                  {[
                    { icon: '📹' },
                    { icon: '⛶' }
                  ].map((c, idx) => (
                    <button key={idx} className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-black/60 transition shadow-lg">
                      {c.icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sidebar Participants */}
              <div className="hidden sm:flex flex-col gap-2 w-[160px] md:w-[200px] h-full shrink-0">
                {[
                  { name: 'Craig Press', src: 'from-blue-200 to-indigo-300', icn: '🎤' },
                  { name: 'Makenna Bergson', src: 'from-amber-200 to-orange-300', icn: '🎤', off: true },
                  { name: 'Allison Septimus', src: 'from-emerald-200 to-teal-300', icn: '🎤' },
                ].map((p, idx) => (
                  <div key={idx} className="flex-1 relative rounded-lg overflow-hidden bg-gradient-to-br shadow-inner">
                    <div className={`absolute inset-0 bg-gradient-to-br ${p.src} opacity-70`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-16 md:w-20 h-16 md:h-20 bg-black/20 rounded-full blur-[2px]" />
                    </div>
                    {/* User Label */}
                    <div className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-2 py-1 rounded text-white text-[10px] md:text-xs">
                      <span className="w-3 h-3 rounded-full bg-white/20 flex items-center justify-center text-[7px] md:text-[9px]">👤</span>
                      {p.name}
                    </div>
                    {/* Mic indicator */}
                    <div className={`absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${p.off ? 'bg-black/40 text-white/50' : 'bg-blue-500 text-white'}`}>
                      {p.icn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Text bottom */}
        <p className="text-[#666] text-sm sm:text-[15px] font-medium leading-relaxed max-w-xl mx-auto mb-10">
          Collaborating with remote teams is easy in your virtual office environment. Enjoy real-time communication within your workspace without any additional software hassle.
        </p>

      </div>
    </section>
  );
}
