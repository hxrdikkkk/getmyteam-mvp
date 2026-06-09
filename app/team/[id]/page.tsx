"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useState } from "react";

// Mock data for 6 teams (matches)
const teamDataMap = {
  "match-1": {
    id: "match-1",
    teamName: "HSR FC Squad",
    sport: "Football",
    matchDate: "Today",
    location: "Kickoff Arena, HSR Layout",
    requiredRole: "Goalkeeper (GK)",
    skillLevel: "Intermediate",
    slotsAvailable: 1,
    description:
      "Join a friendly 7‑a‑side match. We need a reliable goalkeeper to keep the net safe.",
    bannerImage: "/football1.jpg",
  },
  "match-2": {
    id: "match-2",
    teamName: "Tech Giants CC",
    sport: "Cricket",
    matchDate: "Tomorrow",
    location: "Dugout Sports Park, Whitefield",
    requiredRole: "Fast Bowler / All‑rounder",
    skillLevel: "Advanced",
    slotsAvailable: 2,
    description:
      "Corporate T20 showdown. Looking for fast bowlers and versatile all‑rounders.",
    bannerImage: "/football2.jpg",
  },
  "match-3": {
    id: "match-3",
    teamName: "Ballers Club",
    sport: "Basketball",
    matchDate: "Today",
    location: "ActiveLife Arena, Indiranagar",
    requiredRole: "Guard / Forward",
    skillLevel: "Recreational",
    slotsAvailable: 2,
    description:
      "3‑v‑3 half‑court session. Bring your hustle and shooting skills.",
    bannerImage: "/basketball1.jpg",
  },
  "match-4": {
    id: "match-4",
    teamName: "Koramangala Knights",
    sport: "Football",
    matchDate: "Jun 14, 2026",
    location: "Nandan Turf, Koramangala",
    requiredRole: "Striker (ST)",
    skillLevel: "Advanced",
    slotsAvailable: 1,
    description:
      "Weekend league match. Need a clinical striker to finish chances.",
    bannerImage: "/football2.jpg",
  },
  "match-5": {
    id: "match-5",
    teamName: "Grand Slam Duo",
    sport: "Tennis",
    matchDate: "Jun 15, 2026",
    location: "Grand Slam Courts, Jayanagar",
    requiredRole: "Doubles Partner",
    skillLevel: "Intermediate",
    slotsAvailable: 1,
    description:
      "Doubles practice match. Looking for a reliable partner with solid net play.",
    bannerImage: "/basketball2.jpg",
  },
  "match-6": {
    id: "match-6",
    teamName: "Shuttle Masters",
    sport: "Badminton",
    matchDate: "Today",
    location: "Feather shuttle, Marathahalli",
    requiredRole: "Backcourt Smash Specialist",
    skillLevel: "Intermediate / Pro",
    slotsAvailable: 1,
    description:
      "Men's doubles challenge. Need a player with powerful backcourt smashes.",
    bannerImage: "/basketball2.jpg",
  },
} as const;

export default function TeamDetailPage() {
  const { id } = useParams();
  const team = teamDataMap[(id as keyof typeof teamDataMap) ?? "match-1"] ?? teamDataMap["match-1"];
  const [applied, setApplied] = useState(false);

  return (
    <main className="bg-black text-white min-h-screen pt-24 pb-8 px-4 md:px-12 flex flex-col gap-8">
      {/* Hero Section */}
      <section className="relative h-[300px] rounded-2xl overflow-hidden bg-black/40 backdrop-blur-xl border border-white/10 mb-12">
        <Image src={team.bannerImage} alt={team.teamName} fill className="object-cover opacity-80" />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center p-6 space-y-4">
          <h1 className="text-4xl font-bold text-white">{team.teamName}</h1>
          <p className="text-neon font-medium text-lg">{team.sport}</p>
          <p className="text-gray-300">{team.matchDate}</p>
        </div>
      </section>

      {/* Match Information */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4">
          <h3 className="text-neon font-medium mb-1">Location</h3>
          <p className="text-gray-200">{team.location}</p>
        </div>
        <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4">
          <h3 className="text-neon font-medium mb-1">Required Role</h3>
          <p className="text-gray-200">{team.requiredRole}</p>
        </div>
        <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4">
          <h3 className="text-neon font-medium mb-1">Skill Level</h3>
          <p className="text-gray-200">{team.skillLevel}</p>
        </div>
        <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4">
          <h3 className="text-neon font-medium mb-1">Slots Available</h3>
          <p className="text-gray-200">{team.slotsAvailable}</p>
        </div>
      </section>

      {/* Description Section */}
      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">Team Description</h2>
        <p className="text-gray-300">{team.description}</p>
      </section>

      {/* Bottom CTA */}
      <section className="flex justify-center mt-8">
        {applied ? (
          <>
            <button className="px-8 py-3 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30 cursor-default" disabled>
              Application Submitted
            </button>
            <p className="text-gray-300 mt-2 text-center">Team Captain will review your profile.</p>
          </>
        ) : (
          <button onClick={() => setApplied(true)} className="px-8 py-3 rounded-full bg-neon text-black font-bold hover:bg-neon/80 transition-colors">
            Apply For Slot
          </button>
        )}
      </section>
    </main>
  );
}
