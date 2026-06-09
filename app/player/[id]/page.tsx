"use client";

import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useState } from 'react';

// Sample player data map (fallback to id "1" if not found)
const playerDataMap: Record<string, {
  id: string;
  name: string;
  sport: string;
  rating: number;
  bio: string;
  matchesPlayed: number;
  experienceLevel: string;
  mvpAwards: number;
  availability: string;
  preferredLocation: string;
  profileImage: string;
  bannerImage: string;
}> = {
  "1": {
    id: "1",
    name: "Alex Morgan",
    sport: "Football",
    rating: 4.9,
    bio: "Forward with top speed and scoring ability. Passionate about team play and leadership on the field.",
    matchesPlayed: 120,
    experienceLevel: "Professional",
    mvpAwards: 3,
    availability: "Weekends",
    preferredLocation: "Bengaluru",
    profileImage: "/player-avatar.png",
    bannerImage: "/football1.jpg",
  },
  "2": {
    id: "2",
    name: "Virat ",
    sport: "Cricket",
    rating: 4.7,
    bio: "All‑rounder with strong batting and fielding. Known for calm under pressure and strategic mindset.",
    matchesPlayed: 85,
    experienceLevel: "Semi‑Pro",
    mvpAwards: 1,
    availability: "Evenings",
    preferredLocation: "Whitefield",
    profileImage: "/player-avatar.png",
    bannerImage: "/football1.jpg",
  },
  "3": {
    id: "3",
    name: "Ravi Shastri",
    sport: "Basketball",
    rating: 4.8,
    bio: "Point guard known for vision and assists. Drives the tempo and creates scoring opportunities.",
    matchesPlayed: 98,
    experienceLevel: "Professional",
    mvpAwards: 2,
    availability: "Mornings",
    preferredLocation: "Indiranagar",
    profileImage: "/player-avatar.png",
    bannerImage: "/football1.jpg",
  },
};

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <div className="flex space-x-0.5 text-neon">
      {Array.from({ length: full }).map((_, i) => (
        <span key={`full-${i}`}>&#9733;</span>
      ))}
      {half && <span>&#9734;</span>}
      {Array.from({ length: empty }).map((_, i) => (
        <span key={`empty-${i}`} className="text-gray-600">
          &#9734;
        </span>
      ))}
    </div>
  );
}

export default function PlayerDetailPage() {
  const { id } = useParams() as { id?: string };
  const player = playerDataMap[id ?? "1"] ?? playerDataMap["1"];

  return (
    <main className="bg-black text-white min-h-screen pt-24 pb-8 px-4 md:px-12 flex flex-col gap-8">
      {/* Hero Section */}
      <section className="relative h-[400px] rounded-2xl overflow-hidden bg-black/40 backdrop-blur-xl border border-white/10 mb-12">
        <img
          src="/football1.jpg"
          alt="test"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 space-y-4">
          <img
            src="/player-avatar.png"
            alt="player"
            className="w-[150px] h-[150px] rounded-full border-4 border-neon object-cover"
          />
          <h1 className="text-4xl font-bold text-white">{player.name}</h1>
          <div className="flex items-center space-x-1">
            <StarRating rating={player.rating} />
            <span className="text-neon font-medium">{player.rating}</span>
          </div>
          <p className="text-gray-300">{player.sport}</p>
        </div>
      </section>

      {/* About Section */}
      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">About</h2>
        <p className="text-gray-300">{player.bio}</p>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4 text-center">
          <h3 className="text-neon font-medium mb-1">Matches Played</h3>
          <p className="text-gray-200">{player.matchesPlayed}</p>
        </div>
        <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4 text-center">
          <h3 className="text-neon font-medium mb-1">Experience Level</h3>
          <p className="text-gray-200">{player.experienceLevel}</p>
        </div>
        <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4 text-center">
          <h3 className="text-neon font-medium mb-1">MVP Awards</h3>
          <p className="text-gray-200">{player.mvpAwards}</p>
        </div>
      </section>

      {/* Availability Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4">
          <h3 className="text-neon font-medium mb-1">Availability</h3>
          <p className="text-gray-200">{player.availability}</p>
        </div>
        <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4">
          <h3 className="text-neon font-medium mb-1">Preferred Location</h3>
          <p className="text-gray-200">{player.preferredLocation}</p>
        </div>
      </section>

      {/* Reviews Section */}
      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">Reviews</h2>
        <div className="space-y-4">
          <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-neon">John Doe</span>
              <StarRating rating={5} />
            </div>
            <p className="text-gray-300">Excellent player, always delivers on the pitch.</p>
          </div>
          <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-neon">Sarah Lee</span>
              <StarRating rating={4} />
            </div>
            <p className="text-gray-300">Very professional and a team player.</p>
          </div>
          <div className="bg-black/40 backdrop-blur-xl rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-neon">Mike Patel</span>
              <StarRating rating={5} />
            </div>
            <p className="text-gray-300">Superb skill set, a pleasure to work with.</p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="text-center mt-8">
        <button className="px-8 py-3.5 rounded-full bg-neon text-black font-bold hover:bg-neon/80 transition-colors">
          Connect Player
        </button>
      </div>
    </main>
  );
}
