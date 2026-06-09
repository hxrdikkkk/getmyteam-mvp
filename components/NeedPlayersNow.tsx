"use client";

import { useState } from "react";
import { MapPin, CheckCircle, Clock, AlertTriangle, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import Link from "next/link";

interface MatchRequest {
  id: string;
  sport: string;
  title: string;
  location: string;
  date: string;
  time: string;
  slotsOpen: number;
  positionNeeded: string;
  skillLevel: string;
  organizer: string;
  isUrgent: boolean;
}

export default function NeedPlayersNow() {
  const [selectedSport, setSelectedSport] = useState("All");
  const [joinedMatches, setJoinedMatches] = useState<Record<string, boolean>>({});

  const matches: MatchRequest[] = [
    {
      id: "match-1",
      sport: "Football",
      title: "Sunday 7-a-side Friendly",
      location: "Kickoff Arena, HSR Layout",
      date: "Today",
      time: "8:00 PM - 9:30 PM",
      slotsOpen: 1,
      positionNeeded: "Goalkeeper (GK)",
      skillLevel: "Intermediate",
      organizer: "HSR FC",
      isUrgent: true,
    },
    {
      id: "match-2",
      sport: "Cricket",
      title: "T20 Corporate Match",
      location: "Dugout Sports Park, Whitefield",
      date: "Tomorrow",
      time: "7:00 AM - 10:00 AM",
      slotsOpen: 2,
      positionNeeded: "Fast Bowler / All-rounder",
      skillLevel: "Advanced",
      organizer: "Tech Giants CC",
      isUrgent: true,
    },
    {
      id: "match-3",
      sport: "Basketball",
      title: "3v3 Half-court Hoop Session",
      location: "ActiveLife Arena, Indiranagar",
      date: "Today",
      time: "9:00 PM - 10:30 PM",
      slotsOpen: 2,
      positionNeeded: "Guard / Forward",
      skillLevel: "Recreational",
      organizer: "Ballers Club",
      isUrgent: false,
    },
    {
      id: "match-4",
      sport: "Football",
      title: "Weekend League Match Day 4",
      location: "Nandan Turf, Koramangala",
      date: "Jun 14, 2026",
      time: "6:00 PM - 7:30 PM",
      slotsOpen: 1,
      positionNeeded: "Striker (ST)",
      skillLevel: "Advanced",
      organizer: "Koramangala Knights",
      isUrgent: false,
    },
    {
      id: "match-5",
      sport: "Tennis",
      title: "Doubles Practice Match",
      location: "Grand Slam Courts, Jayanagar",
      date: "Jun 15, 2026",
      time: "5:00 PM - 6:30 PM",
      slotsOpen: 1,
      positionNeeded: "Doubles Partner",
      skillLevel: "Intermediate",
      organizer: "Rahul & Friends",
      isUrgent: false,
    },
    {
      id: "match-6",
      sport: "Badminton",
      title: "Men's Doubles Challenge",
      location: "Feather shuttle, Marathahalli",
      date: "Today",
      time: "10:00 PM - 11:30 PM",
      slotsOpen: 1,
      positionNeeded: "Backcourt Smash Specialist",
      skillLevel: "Intermediate / Pro",
      organizer: "Shuttle Masters",
      isUrgent: true,
    },
  ];

  const handleJoin = (id: string) => {
    setJoinedMatches((prev) => ({
      ...prev,
      [id]: true,
    }));
  };

  const filteredMatches =
    selectedSport === "All"
      ? matches
      : matches.filter((m) => m.sport === selectedSport);

  const sports = ["All", "Football", "Cricket", "Basketball", "Tennis", "Badminton"];

  return (
    <section id="need-players" className="py-24 relative overflow-hidden bg-black">
      {/* Light glow overlay */}
      <div className="absolute top-1/2 left-0 h-[500px] w-[500px] rounded-full bg-neon/5 blur-[120px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <ScrollReveal direction="up">
            <span className="text-sm font-bold tracking-widest text-neon uppercase">REAL-TIME MATCHMAKING</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase mt-2">
              Squads Needing Players <span className="text-neon">Now</span>
            </h2>
            <p className="mt-4 text-base text-white/50 max-w-2xl">
              Teams in your vicinity are short on players. Claim a slot, pack your gear, and show up. No complex trials, just plain play.
            </p>
          </ScrollReveal>

          {/* Inline filters */}
          <ScrollReveal direction="up" delay={100} className="shrink-0">
            <div className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/5 max-w-fit">
              {sports.map((sport) => (
                <button
                  key={sport}
                  onClick={() => setSelectedSport(sport)}
                  className={`text-xs font-bold px-4 py-2.5 rounded-xl transition-all ${selectedSport === sport
                    ? "bg-neon text-black"
                    : "text-white/60 hover:text-white"
                    }`}
                >
                  {sport}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Matches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMatches.map((match, idx) => {
            const isJoined = joinedMatches[match.id];
            return (
              <Link
                key={match.id}
                href={`/team/${match.id}`}
                className="block"
              >
                <ScrollReveal
                  direction="up"
                  delay={idx * 100}
                  className="group flex flex-col justify-between glass-panel p-6 rounded-2xl neon-glow-hover h-full"
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-black tracking-wider text-neon/80 bg-neon/10 border border-neon/20 px-2.5 py-1 rounded-md uppercase">
                        {match.sport}
                      </span>
                      {match.isUrgent && !isJoined && (
                        <span className="flex items-center gap-1 text-[10px] font-black uppercase text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded animate-pulse">
                          <AlertTriangle className="h-3 w-3" /> Urgent
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-extrabold tracking-tight text-white mb-2 uppercase group-hover:text-neon transition-colors duration-300">
                      {match.title}
                    </h3>

                    {/* Organizer */}
                    <p className="text-xs text-white/40 mb-5 font-semibold">Posted by: {match.organizer}</p>

                    {/* Specs List */}
                    <div className="space-y-3 mb-6 text-sm">
                      <div className="flex items-center gap-2.5 text-white/70">
                        <MapPin className="h-4 w-4 text-neon/80 shrink-0" />
                        <span className="truncate">{match.location}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-white/70">
                        <Clock className="h-4 w-4 text-neon/80 shrink-0" />
                        <span>{match.date} | {match.time}</span>
                      </div>

                      {/* Highlight Box for Role needed */}
                      <div className="mt-4 p-3 rounded-xl bg-white/2 border border-white/5">
                        <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Role Demanded</div>
                        <div className="text-sm font-black text-white uppercase mt-0.5">{match.positionNeeded}</div>
                        <div className="text-[11px] text-white/50 mt-1 flex justify-between">
                          <span>Level: <strong className="text-white">{match.skillLevel}</strong></span>
                          <span>Slots: <strong className="text-neon">{isJoined ? 0 : match.slotsOpen} Open</strong></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Join CTA Action */}
                  <button
                    onClick={(e) => { e.stopPropagation(); !isJoined && handleJoin(match.id); }}
                    disabled={isJoined}
                    className={`w-full py-3 rounded-xl font-extrabold text-sm tracking-wide uppercase transition-all duration-300 flex items-center justify-center gap-2 ${isJoined
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default"
                      : "bg-white text-black hover:bg-neon hover:shadow-[0_0_15px_rgba(0,255,136,0.3)] cursor-pointer"
                      }`}
                  >
                    {isJoined ? (
                      <>
                        <CheckCircle className="h-4 w-4" /> Applied
                      </>
                    ) : (
                      <>
                        Apply for Slot <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </ScrollReveal>
              </Link>);
          })}
        </div>

        {/* View All Matches Banner */}
        <ScrollReveal direction="up" delay={300} className="mt-12 text-center">
          <a
            href="#find-players"
            className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-neon transition-colors group"
          >
            Create your own matchmaking request
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
