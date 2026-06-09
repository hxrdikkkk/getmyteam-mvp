"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Trophy, MapPin, Users, Calendar, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function Hero() {
  const [activeSport, setActiveSport] = useState("Football");
  const [searchQuery, setSearchQuery] = useState("");

  const sportsList = ["Football", "Cricket", "Basketball", "Tennis", "Badminton"];

  return (
    <section className="relative flex min-h-screen flex-col justify-center pt-32 pb-16 overflow-hidden">
      {/* Background Decorative Ambient Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full -z-10 flex items-center justify-center">
        <div className="w-[800px] h-[800px] rounded-full border border-neon/5 absolute opacity-40 animate-pulse-slow" />
        <div className="w-[500px] h-[500px] rounded-full border border-white/5 absolute opacity-20" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <ScrollReveal direction="up" delay={100}>
              <div className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-neon mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-neon"></span>
                </span>
                Active Matchmaking is Live
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-[0.9] uppercase">
                Find your <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon via-emerald-400 to-white drop-shadow-[0_0_30px_rgba(0,255,136,0.2)]">
                  perfect squad
                </span>
                <br />
                play today.
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <p className="mt-6 text-lg md:text-xl text-white/60 max-w-xl leading-relaxed">
                Connect with local players, replace missing teammates instantly, and book premium sports venues in seconds. No benchwarmers. Just game.
              </p>
            </ScrollReveal>

            {/* Quick Interactive Search Widget */}
            <ScrollReveal direction="up" delay={400} className="mt-10">
              <div className="glass-panel p-2 rounded-2xl md:rounded-full flex flex-col md:flex-row items-stretch md:items-center gap-2 max-w-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-white/10">
                <div className="flex-1 flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-white/10">
                  <Search className="h-5 w-5 text-neon shrink-0 animate-pulse" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search turfs, matches, or positions..."
                    className="bg-transparent border-0 outline-none text-white placeholder-white/40 text-sm w-full font-medium focus:ring-0"
                  />
                </div>
                
                <div className="flex items-center gap-2 px-3 py-1.5 md:py-0 shrink-0">
                  <MapPin className="h-4 w-4 text-white/40 shrink-0" />
                  <span className="text-sm text-white/70 font-semibold">Near Me</span>
                </div>

                <Link
                  href="/need-players"
                  className="rounded-xl md:rounded-full bg-neon text-black font-bold text-sm px-8 py-3.5 hover:bg-neon/90 transition-all flex items-center justify-center gap-2 cursor-pointer hover:shadow-[0_0_15px_rgba(0,255,136,0.4)]"
                >
                  Explore Match
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Sport Quick Filter buttons */}
            <ScrollReveal direction="up" delay={500} className="mt-6 flex flex-wrap gap-2 items-center">
              <span className="text-xs font-semibold text-white/40 uppercase tracking-widest mr-2">Quick Sports:</span>
              {sportsList.map((sport) => (
                <button
                  key={sport}
                  onClick={() => setActiveSport(sport)}
                  className={`text-xs font-bold px-4 py-2 rounded-full border transition-all duration-300 ${
                    activeSport === sport
                      ? "bg-white text-black border-white shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                      : "bg-black/40 text-white/60 border-white/10 hover:text-white hover:border-white/30"
                  }`}
                >
                  {sport}
                </button>
              ))}
            </ScrollReveal>
          </div>

          {/* Hero Visual Mock / Glass Cards */}
          <div className="lg:col-span-5 relative flex flex-col justify-center items-center">
            <ScrollReveal direction="left" delay={300} className="w-full max-w-md">
              <div className="relative glass-panel-neon p-6 rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
                
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-neon/10 rounded-full blur-2xl -z-10" />

                {/* Card Title */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-neon" />
                    <span className="text-xs font-bold tracking-widest text-white/40 uppercase">LIVE RECRUITMENT</span>
                  </div>
                  <span className="rounded-full bg-red-500/15 border border-red-500/30 px-2 py-0.5 text-[10px] font-black text-red-400 uppercase tracking-wider animate-pulse">
                    Urgent
                  </span>
                </div>

                <h3 className="text-2xl font-black tracking-tight text-white uppercase mb-2">
                  Weekend Derby Football
                </h3>
                <p className="text-xs text-white/50 mb-4 flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-neon" /> Kickoff Arena, Bengaluru | 7:00 PM Tonight
                </p>

                {/* Team Details */}
                <div className="glass-panel p-4 rounded-xl border-white/5 bg-white/2 mb-6">
                  <div className="flex items-center justify-between text-sm mb-2.5">
                    <span className="text-white/60 font-medium">Position Required:</span>
                    <span className="font-extrabold text-neon uppercase">Goalkeeper (GK)</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60 font-medium">Skill Level:</span>
                    <span className="font-extrabold text-white">Intermediate/Semi-Pro</span>
                  </div>
                </div>

                {/* Slots info & Avatars */}
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2.5">
                    <div className="h-8 w-8 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-white">JD</div>
                    <div className="h-8 w-8 rounded-full border-2 border-black bg-zinc-700 flex items-center justify-center text-[10px] font-bold text-white">SK</div>
                    <div className="h-8 w-8 rounded-full border-2 border-black bg-zinc-600 flex items-center justify-center text-[10px] font-bold text-white">AS</div>
                    <div className="h-8 w-8 rounded-full border-2 border-black bg-neon/20 border-neon/50 text-neon flex items-center justify-center text-[10px] font-bold">+5</div>
                  </div>
                  
                  <Link
                    href="/need-players"
                    className="text-xs font-bold text-black bg-neon hover:bg-neon/90 px-4 py-2 rounded-lg transition-all"
                  >
                    Claim Slot
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Glowing stat badge cards */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-md mt-6">
              <ScrollReveal direction="up" delay={400} className="glass-panel p-4 rounded-2xl border-white/5 text-center">
                <Users className="h-5 w-5 text-neon mx-auto mb-1.5" />
                <div className="text-xl font-black text-white">12K+</div>
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Players</div>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={500} className="glass-panel p-4 rounded-2xl border-white/5 text-center">
                <Calendar className="h-5 w-5 text-neon mx-auto mb-1.5" />
                <div className="text-xl font-black text-white">4.8K+</div>
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Games Played</div>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={600} className="glass-panel p-4 rounded-2xl border-white/5 text-center">
                <Trophy className="h-5 w-5 text-neon mx-auto mb-1.5" />
                <div className="text-xl font-black text-white">95+</div>
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Arenas</div>
              </ScrollReveal>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
