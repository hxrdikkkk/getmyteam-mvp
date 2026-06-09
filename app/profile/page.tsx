import type { Metadata } from "next";

function BioSection() {
  return (
    <div className="bg-black/60 border border-green-500/30 rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-green-400 mb-4">
        About Me
      </h2>

      <p className="text-white/80">
        Passionate football player who enjoys competitive matches,
        building strong teams, and connecting with athletes across
        different sports through GetMyTeam.
      </p>
    </div>
  );
}
export const metadata: Metadata = {
  title: "Profile | GetMyTeam",
  description: "User profile page for GetMyTeam, showcasing user details and recent activity.",
};

function PerformanceStats() {
  const stats = [
    { label: "Goals", value: 12 },
    { label: "Assists", value: 8 },
    { label: "Pass Accuracy", value: "85%" },
    { label: "Tackles", value: 34 },
  ];
  return (
    <section className="bg-black/60 backdrop-blur-xl rounded-2xl border border-neon/30 p-6 hover:shadow-[0_0_12px_4px_rgba(0,255,0,0.6)] transition">
      <h3 className="text-neon font-medium mb-3">Performance Stats</h3>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="text-center">
            <p className="text-neon text-sm font-medium">{s.label}</p>
            <p className="text-2xl font-bold text-green-400">{s.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
{/* Reviews Section Component */ }
function ReviewsSection() {
  const reviews = [
    { name: "Alex", rating: 5, comment: "Hardik is an unstoppable forward!" },
    { name: "Mia", rating: 4, comment: "Great vision on the field." },
    { name: "Ravi", rating: 5, comment: "Never misses a chance." },
    { name: "Sofia", rating: 4, comment: "Team spirit is top‑notch." },
    { name: "Liam", rating: 5, comment: "Excellent playmaker." },
  ];
  return (
    <section className="bg-black/60 backdrop-blur-xl rounded-2xl border border-neon/30 p-6 mt-6 hover:shadow-[0_0_12px_4px_rgba(0,255,0,0.6)] transition">
      <h3 className="text-neon font-medium mb-3">Reviews</h3>
      <div className="space-y-4">
        {reviews.map((r, i) => (
          <div key={i} className="bg-black/40 backdrop-blur-sm rounded-xl border border-neon/30 p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-neon">{r.name}</p>
              <p className="text-neon">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p>
            </div>
            <p className="text-white/80 text-sm">{r.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


export default function ProfilePage() {
  return (
    <main className="flex flex-col items-center min-h-screen bg-black text-white p-8">
      {/* Cover banner */}
      <section className="w-full h-48 bg-cover bg-center rounded-b-2xl" style={{
        backgroundImage:
          "url('/football2.jpg')"
      }}></section>

      {/* Profile photo and name */}
      <div className="flex flex-col items-center -mt-16">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white">
          <img src="/player1-profile.png" alt="Profile Avatar"
            className="w-full h-full object-cover rounded-xl" />
        </div>
        <h2 className="mt-4 text-3xl font-bold text-white">Hardik <span className="text-green-400">#45</span></h2>
        <p className="text-gray-400">Football • Basketball</p>

      </div>

      {/* Rating and quick stats */}
      <section className="flex space-x-6 mt-6">
        <div className="text-center">
          <p className="text-neon font-medium">Rating</p>
          <p className="text-2xl font-bold text-green-400">4.8</p>
        </div>
        <div className="text-center">
          <p className="text-neon font-medium">Matches</p>
          <p className="text-2xl font-bold text-green-400">24</p>
        </div>
      </section>

      {/* About Me */}
      <BioSection />

      {/* Sports Played */}
      <section className="mt-6 w-full max-w-2xl">
        <h3 className="text-neon font-medium mb-3">Sports Played</h3>
        <p className="text-gray-400">Football, Basketball, Volleyball</p>
      </section>

      {/* Playing Preferences */}
      <section className="mt-6 w-full max-w-2xl">
        <h3 className="text-neon font-medium mb-3">Playing Preferences</h3>
        <p className="text-gray-400">Weekend evenings, Competitive matches</p>
      </section>

      {/* Photo Gallery */}
      <section className="mt-6 w-full max-w-2xl grid grid-cols-3 gap-2">
        <img src="/football2.jpg" alt="Gallery 1" className="object-cover rounded-xl" />
        <img src="/player1-profile.png" alt="Gallery 2" className="object-cover rounded-xl" />
        <img src="/player1-profile.png" alt="Gallery 3" className="object-cover rounded-xl" />
      </section>

      {/* Reviews */}
      <ReviewsSection />

      {/* Activity Timeline */}
      <section className="mt-6 w-full max-w-2xl">
        <h3 className="text-neon font-medium mb-3">Activity Timeline</h3>
        <ul className="space-y-2 text-gray-400">
          <li>⚽ Joined team Alpha - 2 weeks ago</li>
          <li>🏆 Won local tournament - 1 month ago</li>
          <li>📸 Uploaded new match video - 3 days ago</li>
        </ul>
      </section>

      <p className="mt-6 text-center text-gray-500 max-w-2xl">
        This is a placeholder profile page. Here you will see your personal information, statistics, and recent activity
        within the GetMyTeam platform.
      </p>
    </main>)

}


