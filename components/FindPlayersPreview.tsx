"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, CheckCircle, UserPlus, MapPin } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface PlayerProfile {
  id: string;
  name: string;
  sport: string;
  avatar: string;
  position: string;
  level: "Elite" | "Pro" | "Intermediate" | "Recreational";
  rating: number;
  matchesPlayed: number;
  availability: string;
  location: string;
}

export default function FindPlayersPreview() {
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [invitedPlayers, setInvitedPlayers] = useState<Record<string, boolean>>({});

  const players: PlayerProfile[] = [
    {
      id: "player-1",
      name: "Arjun Sharma",
      sport: "Football",
      avatar: "/player-avatar.png",
      position: "Striker (ST) / Winger",
      level: "Elite",
      rating: 4.9,
      matchesPlayed: 142,
      availability: "Available Tonight",
      location: "Koramangala, Bengaluru",
    },
    {
      id: "player-2",
      name: "Sarah Mathews",
      sport: "Basketball",
      avatar: "/player-avatar.png",
      position: "Point Guard (PG)",
      level: "Pro",
      rating: 4.8,
      matchesPlayed: 98,
      availability: "Available Weekends",
      location: "Indiranagar, Bengaluru",
    },
    {
      id: "player-3",
      name: "Rohan Das",
      sport: "Cricket",
      avatar: "/player-avatar.png",
      position: "All-Rounder (Spin/Middle Order)",
      level: "Intermediate",
      rating: 4.5,
      matchesPlayed: 64,
      availability: "Available Saturday",
      location: "Whitefield, Bengaluru",
    },
    {
      id: "player-4",
      name: "Vikram Malhotra",
      sport: "Football",
      avatar: "/player-avatar.png",
      position: "Center Back (CB)",
      level: "Pro",
      rating: 4.7,
      matchesPlayed: 110,
      availability: "Available Tonight",
      location: "HSR Layout, Bengaluru",
    },
    {
      id: "player-5",
      name: "Nikhil Kulkarni",
      sport: "Badminton",
      avatar: "/player-avatar.png",
      position: "Singles / Doubles",
      level: "Elite",
      rating: 5.0,
      matchesPlayed: 200,
      availability: "Available Sunday",
      location: "Marathahalli, Bengaluru",
    },
    {
      id: "player-6",
      name: "Priya Rao",
      sport: "Tennis",
      avatar: "/player-avatar.png",
      position: "Singles Specialist",
      level: "Intermediate",
      rating: 4.4,
      matchesPlayed: 45,
      availability: "Available Weekdays",
      location: "Jayanagar, Bengaluru",
    },
  ];

  const handleInvite = (id: string) => {
    setInvitedPlayers((prev) => ({
      ...prev,
      [id]: true,
    }));
  };

  const filteredPlayers =
    selectedLevel === "All"
      ? players
      : players.filter((p) => p.level === selectedLevel);

  const levels = ["All", "Elite", "Pro", "Intermediate"];

  return (
    <section id="find-players" className="py-24 relative overflow-hidden bg-black/50 border-y border-white/5">
      {/* Dynamic neon orb */}
      <div className="absolute top-[20%] right-[-10%] h-[600px] w-[600px] rounded-full bg-emerald-500/5 blur-[150px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <ScrollReveal direction="up">
            <span className="text-sm font-bold tracking-widest text-neon uppercase">RECRUIT TOP ATHLETES</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase mt-2">
              Browse Available <span className="text-neon">Players</span>
            </h2>
            <p className="mt-4 text-base text-white/50 max-w-2xl">
              Connect with vetted local sports enthusiasts looking to join matches. Review skills, stats, rankings, and invite them directly.
            </p>
          </ScrollReveal>

          {/* Level Filter */}
          <ScrollReveal direction="up" delay={100} className="shrink-0">
            <div className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/5 max-w-fit">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`text-xs font-bold px-4 py-2.5 rounded-xl transition-all ${
                    selectedLevel === level
                      ? "bg-neon text-black"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlayers.map((player, idx) => {
            const isInvited = invitedPlayers[player.id];
            const linkMap: Record<string, string> = {
              "player-1": "/player/1",
              "player-2": "/player/2",
              "player-3": "/player/3",
              "player-4": "/player/1",
              "player-5": "/player/2",
              "player-6": "/player/3",
            };
            const href = linkMap[player.id] ?? "/player/1";
            return (
              <Link href={href} key={player.id} className="block">
                <ScrollReveal
                  direction="up"
                  delay={idx * 100}
                  className="group flex flex-col justify-between glass-panel p-6 rounded-2xl neon-glow-hover relative overflow-hidden"
                >
                  <div>
                    {/* Player header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="relative h-14 w-14 rounded-full overflow-hidden border border-neon/30 bg-zinc-900 shrink-0">
                        <Image
                          src={player.avatar}
                          alt={player.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-white uppercase group-hover:text-neon transition-colors duration-300">
                          {player.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs font-bold text-neon/80 uppercase">{player.sport}</span>
                          <span className="h-1 w-1 rounded-full bg-white/30" />
                          <span className="text-[11px] text-white/50">{player.position}</span>
                        </div>
                      </div>
                    </div>

                    {/* Level & Availability info */}
                    <div className="flex items-center justify-between gap-2 mb-6 p-3 rounded-xl bg-white/2 border border-white/5 text-xs">
                      <div>
                        <div className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Tier</div>
                        <div className="font-extrabold text-white uppercase mt-0.5">{player.level}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Status</div>
                        <div className="font-extrabold text-neon uppercase mt-0.5">{player.availability}</div>
                      </div>
                    </div>

                    {/* Rating / Stats */}
                    <div className="grid grid-cols-2 gap-4 text-xs mb-6 border-b border-white/5 pb-4">
                      <div>
                        <span className="text-white/40 font-semibold block uppercase">Rating</span>
                        <span className="text-sm font-black text-white flex items-center gap-1 mt-0.5">
                          <Star className="h-3.5 w-3.5 fill-neon text-neon" /> {player.rating} / 5.0
                        </span>
                      </div>
                      <div>
                        <span className="text-white/40 font-semibold block uppercase">Matches Played</span>
                        <span className="text-sm font-black text-white mt-0.5 block">{player.matchesPlayed} Matches</span>
                      </div>
                    </div>

                    {/* Location info */}
                    <div className="flex items-center gap-2 text-xs text-white/50 mb-6 font-semibold">
                      <MapPin className="h-3.5 w-3.5 text-neon" />
                      <span>{player.location}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); !isInvited && handleInvite(player.id); }}
                    disabled={isInvited}
                    className={`w-full py-3 rounded-xl font-extrabold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                      isInvited
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default"
                        : "bg-white/5 text-white hover:bg-neon hover:text-black border border-white/10 hover:border-transparent cursor-pointer"
                    }`}
                  >
                    {isInvited ? (
                      <>
                        <CheckCircle className="h-3.5 w-3.5" /> Invited to Squad
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-3.5 w-3.5" /> Recruit Player
                      </>
                    )}
                  </button>
                </ScrollReveal>
              </Link>
            );
          })}
        </div>

        {/* View All Athletes CTA */}
        <ScrollReveal direction="up" delay={300} className="mt-12 text-center">
          <button className="px-8 py-3.5 rounded-full border border-white/10 hover:border-white/30 text-xs font-bold uppercase tracking-wider text-white hover:text-neon transition-all bg-black/45">
            Load More Local Athletes
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
