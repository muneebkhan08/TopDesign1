import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/* ── Animated Clock Component (Interactive Neon / Digital Style) ── */
function AnimatedClock() {
  const clockRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth 3D tilt tracking
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [18, -18]), { damping: 30, stiffness: 120 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-18, 18]), { damping: 30, stiffness: 120 });
  const beamScale = useSpring(useTransform(mouseX, [0, 1], [1, 1.0]), { stiffness: 100 }); // Optional tie later

  const handleMouseMove = (e) => {
    if (!clockRef.current) return;
    const rect = clockRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setIsHovered(false);
  };

  const [time, setTime] = useState(new Date());
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { isVisibleRef.current = entry.isIntersecting; },
      { threshold: 0 }
    );
    if (clockRef.current) observer.observe(clockRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frameId;
    const render = () => {
      if (isVisibleRef.current) {
        setTime(new Date());
      }
      frameId = requestAnimationFrame(render);
    };
    frameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Ultra-smooth seamless time extraction
  const s = time.getSeconds() + time.getMilliseconds() / 1000;
  const m = time.getMinutes() + s / 60;
  const h = (time.getHours() % 12) + m / 60;

  const secDeg = s * 6;
  const minDeg = m * 6;
  const hrDeg = h * 30;

  const SIZE = 380;
  const CX = SIZE / 2;
  const CY = SIZE / 2;
  const R = 145; // Inner dial radius

  const hourNumbers = Array.from({ length: 12 }, (_, i) => {
    const num = i === 0 ? 12 : i;
    const angle = (i * 30 - 90) * (Math.PI / 180);
    const x = CX + (R - 20) * Math.cos(angle);
    const y = CY + (R - 20) * Math.sin(angle);
    return { num, x, y };
  });

  return (
    <div 
      className="relative flex items-center justify-center group perspective-[1000px] cursor-crosshair" 
      style={{ width: SIZE, height: SIZE }}
      ref={clockRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      
      <motion.div 
        className="relative w-full h-full"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {/* ── Volumetric Sharp Beams (Intersecting Behind) ── */}
        <motion.div 
          className="absolute inset-0 pointer-events-none" 
          style={{ transform: "translateZ(-40px)" }}
          animate={{ scale: isHovered ? 1.15 : 1, opacity: isHovered ? 1 : 0.8 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Orange/Red beam from top left */}
          <div 
            className="absolute origin-bottom-right"
            style={{
              top: '-30%', left: '-80%', width: '150%', height: '80px',
              background: 'linear-gradient(90deg, transparent 0%, rgba(234,88,12,0.6) 50%, rgba(255,100,20,0.8) 80%, transparent 100%)',
              transform: 'rotate(20deg)',
              filter: 'blur(20px)',
            }}
          />
          <div 
            className="absolute origin-bottom-right"
            style={{
              top: '-15%', left: '-60%', width: '130%', height: '15px',
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,120,50,0.8) 70%, transparent 100%)',
              transform: 'rotate(20deg)',
              filter: 'blur(6px)',
            }}
          />

          {/* Blue beam from bottom right */}
          <div 
            className="absolute origin-top-left"
            style={{
              bottom: '-30%', right: '-80%', width: '150%', height: '80px',
              background: 'linear-gradient(270deg, transparent 0%, rgba(59,130,246,0.6) 50%, rgba(79,70,229,0.8) 80%, transparent 100%)',
              transform: 'rotate(20deg)',
              filter: 'blur(20px)',
            }}
          />
          <div 
            className="absolute origin-top-left"
            style={{
              bottom: '-15%', right: '-60%', width: '130%', height: '15px',
              background: 'linear-gradient(270deg, transparent 0%, rgba(99,102,241,0.8) 70%, transparent 100%)',
              transform: 'rotate(20deg)',
              filter: 'blur(6px)',
            }}
          />
        </motion.div>

        {/* ── Outer Chassis / Bezel ── */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: '#040507',
            boxShadow: '0 40px 80px rgba(0,0,0,0.9), inset 0 2px 4px rgba(255,255,255,0.04), inset 0 -5px 20px rgba(0,0,0,1)',
            border: '1px solid rgba(255,255,255,0.03)'
          }}
        />

        {/* Flat Number Ring */}
        <div 
          className="absolute rounded-full"
          style={{
            inset: '16px',
            background: '#0a0b0e',
            boxShadow: 'inset 0 6px 15px rgba(0,0,0,1), 0 1px 1px rgba(255,255,255,0.06)',
            transform: 'translateZ(10px)'
          }}
        />
        
        {/* ── Dial Face (Dot Matrix Grid) ── */}
        <div 
          className="absolute rounded-full overflow-hidden"
          style={{ inset: '45px', backgroundColor: '#070709', transform: 'translateZ(15px)', boxShadow: '0 0 20px rgba(0,0,0,0.8)' }}
        >
          <div 
            className="absolute inset-0 transition-transform duration-700 ease-out" 
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)',
              backgroundSize: '4px 4px',
              backgroundPosition: 'center',
              opacity: 0.5,
              transform: isHovered ? 'scale(1.02)' : 'scale(1)'
            }}
          />
          {/* Interactive cursor highlight on grid */}
          <motion.div 
            className="absolute rounded-full pointer-events-none"
            style={{
              width: '200px', height: '200px',
              x: useTransform(mouseX, [0, 1], [-100, SIZE-100]),
              y: useTransform(mouseY, [0, 1], [-100, SIZE-100]),
              background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 60%)',
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.2 }}
          />
          {/* Shadow vignette hiding edges of grid */}
          <div className="absolute inset-0 shadow-[inset_0_0_40px_20px_#070709]" />
        </div>

        {/* ── Multi-color Ambient Fill ── */}
        <div 
          className="absolute rounded-full pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            inset: '10px',
            background: 'linear-gradient(135deg, rgba(59,130,246,0.3) 0%, transparent 40%, transparent 60%, rgba(234,88,12,0.3) 100%)',
            filter: 'blur(30px)',
            transform: 'translateZ(18px)'
          }}
        />

        {/* ── SVG Foreground (Marks, Numbers, Logo, Hands) ── */}
        <motion.svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="absolute inset-0 z-10 w-full h-full"
          style={{ transform: 'translateZ(30px)', filter: 'drop-shadow(0 20px 20px rgba(0,0,0,0.5))' }}
        >
          {/* Glow Filters */}
          <defs>
            <filter id="glowBlue" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="glowOrange" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <linearGradient id="blueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
               <stop offset="0%" stopColor="rgba(59,130,246,0.1)" />
               <stop offset="50%" stopColor="rgba(59,130,246,1)" />
               <stop offset="100%" stopColor="rgba(59,130,246,0.1)" />
            </linearGradient>
            <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
               <stop offset="0%" stopColor="rgba(234,88,12,0.1)" />
               <stop offset="50%" stopColor="rgba(234,88,12,1)" />
               <stop offset="100%" stopColor="rgba(234,88,12,0.1)" />
            </linearGradient>
            
            <filter id="logoShadow">
               <feDropShadow dx="0" dy="15" stdDeviation="15" floodColor="#000" floodOpacity="1" />
            </filter>

            {/* Sweep scanner gradient */}
            <linearGradient id="scannerGlow" x1="0%" y1="0%" x2="0%" y2="100%">
               <stop offset="0%" stopColor="rgba(255,255,255,0.0)" />
               <stop offset="90%" stopColor="rgba(255,255,255,0.25)" />
               <stop offset="100%" stopColor="rgba(255,255,255,0.6)" />
            </linearGradient>
          </defs>

          {/* Glowing scanner sweep behind the neon rings */}
          <g transform={`rotate(${secDeg}, ${CX}, ${CY})`}>
             <circle cx={CX} cy={CY} r={R - 20} fill="none" stroke="url(#scannerGlow)" strokeWidth="40" opacity={isHovered ? 0.3 : 0.15} style={{ transition: 'opacity 0.5s' }} />
          </g>

          {/* ── Outer tick marks (On the dark ring) ── */}
          {Array.from({ length: 120 }).map((_, i) => {
            const angle = (i * 3 - 90) * (Math.PI / 180);
            const isMajor = i % 10 === 0;
            const isMedium = i % 5 === 0;
            const tickR = R + 18;
            return (
              <line
                key={i}
                x1={CX + tickR * Math.cos(angle)}
                y1={CY + tickR * Math.sin(angle)}
                x2={CX + (tickR + (isMajor ? 6 : isMedium ? 4 : 2)) * Math.cos(angle)}
                y2={CY + (tickR + (isMajor ? 6 : isMedium ? 4 : 2)) * Math.sin(angle)}
                stroke={isMajor ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.03)'}
                strokeWidth={isMajor ? 1.5 : 1}
                strokeLinecap="round"
              />
            );
          })}

          {/* Flat 1-12 Hour numbers on outer ring */}
          {hourNumbers.map(({ num, x, y }) => {
            // Push numbers further out to sit right perfectly on the dark track
            const angle = (num * 30 - 90) * (Math.PI / 180);
            const numX = CX + (R + 10) * Math.cos(angle);
            const numY = CY + (R + 10) * Math.sin(angle);
            return (
              <text
                key={num}
                x={numX} y={numY}
                textAnchor="middle" dominantBaseline="central"
                fill="rgba(255,255,255,0.15)"
                fontSize="10" fontWeight="500"
                fontFamily="Inter, sans-serif"
              >
                {num}
              </text>
            );
          })}

          {/* ── Vivid Split Neon Rings ── */}
          {/* Base soft white inner rim to separate dot matrix */}
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

          {/* Left Arc: Neon Blue */}
          <path 
             d={`M ${CX} ${CY - R + 2} A ${R-2} ${R-2} 0 0 0 ${CX} ${CY + R - 2}`} 
             fill="none" stroke="url(#blueGrad)" strokeWidth="4" strokeLinecap="round"
             filter="url(#glowBlue)" 
          />
          {/* Right Arc: Neon Orange */}
          <path 
             d={`M ${CX} ${CY - R + 2} A ${R-2} ${R-2} 0 0 1 ${CX} ${CY + R - 2}`} 
             fill="none" stroke="url(#orangeGrad)" strokeWidth="4" strokeLinecap="round"
             filter="url(#glowOrange)" 
          />


          {/* ── Chunky Center Logo (Huly H) ── */}
          <g transform={`translate(${CX}, ${CY}) scale(1.4)`} filter="url(#logoShadow)">
             {/* Logo Fill base */}
             <g fill="#0b0b0e" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5">
               {/* Top-Left Square */}
               <rect x="-24" y="-24" width="16" height="16" rx="4" />
               {/* Bottom-Right Square */}
               <rect x="8" y="8" width="16" height="16" rx="4" />
               {/* Top-Right Long Block */}
               <rect x="8" y="-24" width="16" height="28" rx="4" />
               {/* Bottom-Left Long Block */}
               <rect x="-24" y="-4" width="16" height="28" rx="4" />
               {/* Diagonal Connecting Bridge */}
               <path d="M -8 -2 L -8 8 L 8 2 L 8 -8 Z" />
             </g>
             {/* Inner Bevel Highlight overlay */}
             <g fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="1" transform="translate(0, 1)">
               <rect x="-24" y="-24" width="16" height="16" rx="4" />
               <rect x="8" y="8" width="16" height="16" rx="4" />
               <rect x="8" y="-24" width="16" height="28" rx="4" />
               <rect x="-24" y="-4" width="16" height="28" rx="4" />
               <path d="M -8 -2 L -8 8 L 8 2 L 8 -8 Z" />
             </g>
          </g>

          {/* ── Subtly Glowing Indicators (Time markers) ── */}
          {/* Blue hour marker dot */}
          <g transform={`rotate(${hrDeg}, ${CX}, ${CY})`}>
            <circle cx={CX} cy={CY - R + 18} r="3" fill="#3b82f6" filter="url(#glowBlue)" />
          </g>

          {/* Orange minute marker dot */}
          <g transform={`rotate(${minDeg}, ${CX}, ${CY})`}>
            <circle cx={CX} cy={CY - R + 18} r="2.5" fill="#f97316" filter="url(#glowOrange)" />
          </g>
          
          {/* Sweep Second Hand */}
          <g transform={`rotate(${secDeg}, ${CX}, ${CY})`}>
            <line
              x1={CX} y1={CY + 25} x2={CX} y2={CY - R + 25}
              stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeLinecap="round"
            />
            <circle cx={CX} cy={CY - R + 25} r="2" fill="rgba(255,255,255,0.8)" filter="url(#glowBlue)" />
          </g>

          {/* Center hardware pin */}
          <circle cx={CX} cy={CY} r="6" fill="#040507" />
          <circle cx={CX} cy={CY} r="3" fill="#18191e" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
        </motion.svg>

        {/* ── Side Crown ── */}
        <div
          className="absolute z-0 transition-transform duration-500"
          style={{
            right: '-10px', top: '50%', transform: `translateY(-50%) translateZ(4px) scaleX(${isHovered ? 1.2 : 1})`,
            width: '10px', height: '30px',
            background: 'linear-gradient(180deg, #111, #242428, #111)',
            borderTopRightRadius: '4px',
            borderBottomRightRadius: '4px',
            border: '1px solid rgba(255,255,255,0.1)',
            borderLeft: 'none',
            boxShadow: 'inset -1px 0 3px rgba(255,255,255,0.2)'
          }}
        />
      </motion.div>
    </div>
  );
}

/* ── Slack Logo SVG ── */
function SlackLogo({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z" fill="#E01E5A"/>
      <path d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z" fill="#36C5F0"/>
      <path d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zm-1.27 0a2.528 2.528 0 0 1-2.522 2.521 2.527 2.527 0 0 1-2.521-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.522 2.522v6.312z" fill="#2EB67D"/>
      <path d="M15.165 18.956a2.528 2.528 0 0 1 2.522 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.521-2.522v-2.522h2.521zm0-1.27a2.527 2.527 0 0 1-2.521-2.522 2.528 2.528 0 0 1 2.521-2.522h6.313A2.528 2.528 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.521h-6.313z" fill="#ECB22E"/>
    </svg>
  );
}

export default function JoinSection() {
  return (
    <section className="section-dark relative overflow-hidden">
      {/* Deep background void */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#070709] to-[#050505]" />

      {/* Extended atmospheric light — orange top-left */}
      <div
        className="absolute animate-pulse-slow pointer-events-none"
        style={{
          top: '-10%', left: '-10%', width: '60%', height: '80%',
          background: 'radial-gradient(ellipse at 30% 40%, rgba(234,88,12,0.12) 0%, transparent 60%)',
          filter: 'blur(70px)',
        }}
      />
      {/* Extended atmospheric light — blue bottom-right */}
      <div
        className="absolute animate-pulse-slow-2 pointer-events-none"
        style={{
          bottom: '-10%', right: '-10%', width: '60%', height: '80%',
          background: 'radial-gradient(ellipse at 70% 60%, rgba(59,130,246,0.12) 0%, transparent 60%)',
          filter: 'blur(70px)',
        }}
      />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-20 md:py-28 lg:py-36">
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-10 lg:gap-16">

          {/* ── Left: Animated Clock ── */}
          <motion.div
            className="flex-shrink-0 relative scale-[0.65] sm:scale-[0.8] md:scale-100 origin-center"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <AnimatedClock />
          </motion.div>

          {/* ── Right: Text + CTAs ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <h2
              className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.05] mb-3 sm:mb-5"
            >
              Join the<br />Movement
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-white/40 max-w-md mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed">
              Unlock the future of productivity with Huly.<br />
              Remember, this journey is just getting started.
            </p>

            <div className="flex gap-3 sm:gap-4 flex-wrap justify-center lg:justify-start">
              {/* SEE IN ACTION button */}
              <a
                href="#"
                className="group relative inline-flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-white text-black font-bold uppercase text-[10px] sm:text-xs tracking-widest overflow-hidden hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300 shadow-[0_0_30px_rgba(245,158,11,0.15)]"
              >
                <span
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'radial-gradient(ellipse at 25% 50%, rgba(245,158,11,0.55) 0%, rgba(234,88,12,0.2) 45%, transparent 75%)',
                  }}
                />
                <span className="relative z-10">SEE IN ACTION</span>
                <span className="relative z-10 group-hover:translate-x-0.5 transition-transform">→</span>
              </a>

              {/* JOIN OUR SLACK button */}
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-white/[0.05] text-white font-bold uppercase text-[10px] sm:text-xs tracking-widest backdrop-blur-md hover:bg-white/[0.09] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  border: '1px solid rgba(234,88,12,0.35)',
                  boxShadow: '0 0 20px rgba(234,88,12,0.08), inset 0 0 20px rgba(234,88,12,0.03)',
                }}
              >
                <SlackLogo className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                JOIN OUR SLACK
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
