"use client";

export default function BackgroundGrid() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-black">
      {/* Dark Ambient Glowing Lights */}
      <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-neon/10 blur-[150px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[700px] w-[700px] rounded-full bg-neon/5 blur-[180px]" />
      <div className="absolute top-[30%] right-[20%] h-[400px] w-[400px] rounded-full bg-emerald-500/5 blur-[140px]" />

      {/* Grid Pattern Layer */}
      <div className="absolute inset-0 grid-bg-overlay opacity-30" />
      <div className="absolute inset-0 grid-bg-overlay-neon opacity-20" />

      {/* Radial Gradient to fade out grids towards edge */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#000000_90%)]" />
      
      {/* Decorative vertical glowing lines or accents */}
      <div className="absolute inset-y-0 left-1/4 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      <div className="absolute inset-y-0 right-1/4 w-[1px] bg-gradient-to-b from-transparent via-neon/10 to-transparent" />
    </div>
  );
}
