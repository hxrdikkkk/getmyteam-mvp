import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | GetMyTeam",
  description: "Premium athlete dashboard with profile, stats, and actions.",
};

// Mock data (unchanged)
const mockUser = {
  name: "Hardik",
  avatar: "https://ui-avatars.com/api/?name=Hardik&background=00FF88&color=000000&size=256",
  level: "Pro",
  gmtPoints: 45,
  gmtTarget: 50,
  gamesPlayed: 12,
  teammatesConnected: 8,
  turfBookings: 5,
};

const mockUpcomingGame = {
  opponent: "Rival FC",
  date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
  venue: "Stadium A",
};

const mockUpcomingGames = [
  { date: "2024-07-01", time: "18:00", venue: "Stadium A", team: "Team Alpha" },
  { date: "2024-07-05", time: "20:00", venue: "Stadium B", team: "Team Beta" },
];

const mockInvitations = [
  { id: 1, from: "Player One" },
  { id: 2, from: "Player Two" },
];

const mockRecentBookings = [
  { venue: "Stadium A", date: "2024-06-20", slots: "2h" },
  { venue: "Stadium C", date: "2024-06-18", slots: "1.5h" },
];

function formatCountdown(date: Date) {
  const diff = date.getTime() - Date.now();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return `${days}d ${hours}h ${minutes}m`;
}

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-black text-white p-6 md:p-12 mt-28 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Container */}
      <div className="flex flex-col lg:flex-row gap-12">
        {/* LEFT COLUMN */}
        <div className="flex-1 space-y-8">
          {/* Welcome & Countdown */}
          <section className="bg-black/60 backdrop-blur-xl rounded-2xl border border-neon/30 p-8 shadow-neon-glow transition hover:shadow-[0_0_15px_5px_rgba(0,255,0,0.6)]">
            <h1 className="text-4xl md:text-5xl font-bold text-neon mb-3">Welcome back, {mockUser.name}!</h1>
            <p className="text-lg md:text-xl text-green-400">
              Upcoming game starts in {formatCountdown(mockUpcomingGame.date)}
            </p>
          </section>

          {/* Upcoming Matches Timeline */}
          <section className="bg-black/60 backdrop-blur-xl rounded-2xl border border-neon/30 p-6 shadow-neon-glow transition hover:shadow-[0_0_12px_4px_rgba(0,255,0,0.5)]">
            <h2 className="text-2xl font-bold text-neon mb-4">Upcoming Matches</h2>
            <div className="space-y-3">
              {mockUpcomingGames.map((game, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center bg-black/40 backdrop-blur-sm rounded-lg p-3 hover:border-neon-500 hover:shadow-[0_0_8px_2px_rgba(0,255,0,0.5)] transition"
                >
                  <div>
                    <p className="font-medium text-neon">{game.team}</p>
                    <p className="text-sm text-white/70">{game.venue}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-white/70">{game.date}</p>
                    <p className="font-semibold text-green-400">{game.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Team Invitations */}
          <section className="bg-black/60 backdrop-blur-xl rounded-2xl border border-neon/30 p-6 shadow-neon-glow transition hover:shadow-[0_0_12px_4px_rgba(0,255,0,0.5)]">
            <h2 className="text-2xl font-bold text-neon mb-4">Team Invitations</h2>
            <div className="space-y-3">
              {mockInvitations.map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between bg-black/40 backdrop-blur-sm rounded-lg p-3 hover:border-neon-500 hover:shadow-[0_0_8px_2px_rgba(0,255,0,0.5)] transition"
                >
                  <span className="text-white/90">{inv.from} wants to join your team</span>
                  <div className="space-x-2">
                    <button className="px-3 py-1 bg-neon text-black rounded hover:bg-neon/80 transition text-sm">
                      Accept
                    </button>
                    <button className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600 transition text-sm">
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Turf Bookings */}
          <section className="bg-black/60 backdrop-blur-xl rounded-2xl border border-neon/30 p-6 shadow-neon-glow transition hover:shadow-[0_0_12px_4px_rgba(0,255,0,0.5)]">
            <h2 className="text-2xl font-bold text-neon mb-4">Recent Turf Bookings</h2>
            <ul className="space-y-2">
              {mockRecentBookings.map((b, idx) => (
                <li
                  key={idx}
                  className="flex justify-between items-center bg-black/40 backdrop-blur-sm rounded-lg p-3 hover:border-neon-500 hover:shadow-[0_0_8px_2px_rgba(0,255,0,0.5)] transition"
                >
                  <span>{b.venue}</span>
                  <span>{b.date}</span>
                  <span>{b.slots}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* RIGHT COLUMN */}
        <div className="w-full lg:w-80 space-y-8">
          {/* Profile Card */}
          <section className="bg-black/60 backdrop-blur-xl rounded-2xl border border-neon/30 p-6 text-center shadow-neon-glow transition hover:shadow-[0_0_15px_5px_rgba(0,255,0,0.6)]">
            <div className="relative mx-auto mb-4 w-24 h-24">
              <img
                src={mockUser.avatar}
                alt="Avatar"
                className="w-full h-full rounded-full border-2 border-neon"
              />
              {/* GMT points circular progress */}
              <svg className="absolute inset-0" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="rgba(0,255,136,0.2)"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#00FF88"
                  strokeWidth="3"
                  strokeDasharray={`${(mockUser.gmtPoints / mockUser.gmtTarget) * 100} 100`}
                />
                <text x="18" y="20.35" className="text-xs fill-white" textAnchor="middle" dominantBaseline="central">
                  {mockUser.gmtPoints}/{mockUser.gmtTarget}
                </text>
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-neon mb-1 flex items-center justify-center gap-2">
              {mockUser.name}
              <span className="px-2 py-0.5 bg-neon text-black rounded-full text-sm font-medium">{mockUser.level}</span>
            </h3>
          </section>

          {/* Stats Cards */}
          <section className="space-y-3">
            <div className="bg-black/50 backdrop-blur-sm rounded-xl border border-neon/30 p-3 text-center hover:border-neon-500 hover:shadow-[0_0_8px_2px_rgba(0,255,0,0.5)] transition">
              <h4 className="text-neon font-medium mb-1">Games Played</h4>
              <p className="text-2xl font-bold text-green-400">{mockUser.gamesPlayed}</p>
            </div>
            <div className="bg-black/50 backdrop-blur-sm rounded-xl border border-neon/30 p-3 text-center hover:border-neon-500 hover:shadow-[0_0_8px_2px_rgba(0,255,0,0.5)] transition">
              <h4 className="text-neon font-medium mb-1">Teammates Connected</h4>
              <p className="text-2xl font-bold text-green-400">{mockUser.teammatesConnected}</p>
            </div>
            <div className="bg-black/50 backdrop-blur-sm rounded-xl border border-neon/30 p-3 text-center hover:border-neon-500 hover:shadow-[0_0_8px_2px_rgba(0,255,0,0.5)] transition">
              <h4 className="text-neon font-medium mb-1">Turf Bookings</h4>
              <p className="text-2xl font-bold text-green-400">{mockUser.turfBookings}</p>
            </div>
          </section>

          {/* Quick Actions */}
          <section className="text-center">
            <h2 className="text-2xl font-bold text-neon mb-4">Quick Actions</h2>
            <div className="flex flex-col gap-3">
              <button className="w-full px-4 py-2 bg-neon text-black rounded hover:bg-neon/80 transition font-medium">
                Find Players
              </button>
              <button className="w-full px-4 py-2 bg-neon text-black rounded hover:bg-neon/80 transition font-medium">
                Need Players
              </button>
              <button className="w-full px-4 py-2 bg-neon text-black rounded hover:bg-neon/80 transition font-medium">
                Book Turf
              </button>
              <button className="w-full px-4 py-2 bg-neon text-black rounded hover:bg-neon/80 transition font-medium">
                Create Match
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}




