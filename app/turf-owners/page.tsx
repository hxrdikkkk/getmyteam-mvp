import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Turf Owners | GetMyTeam",
  description: "Landing page for turf owners to join GetMyTeam, showcasing benefits, revenue growth, and easy onboarding.",
};

export default function TurfOwnersPage() {
  return (
    <main className="flex flex-col bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-black py-24">

      </section>

      {/* Benefits Section */}
      <section className="max-w-5xl mx-auto py-16 px-4">
        <h2 className="text-4xl font-black text-neon mb-8 text-center">
          Why Join GetMyTeam?
        </h2>
        <ul className="grid md:grid-cols-2 gap-8">
          <li className="flex items-start gap-4">
            <span className="text-neon text-2xl font-bold">①</span>
            <div>
              <h3 className="text-2xl font-bold mb-2">Expand Your Reach</h3>
              <p className="text-white/80">
                Connect with thousands of active players looking for venues.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-neon text-2xl font-bold">②</span>
            <div>
              <h3 className="text-2xl font-bold mb-2">Boost Utilisation</h3>
              <p className="text-white/80">
                Fill empty slots instantly with real‑time match‑making.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-neon text-2xl font-bold">③</span>
            <div>
              <h3 className="text-2xl font-bold mb-2">Revenue Growth</h3>
              <p className="text-white/80">
                Increase bookings by up to 30% with our targeted promotions.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-neon text-2xl font-bold">④</span>
            <div>
              <h3 className="text-2xl font-bold mb-2">Simple Management</h3>
              <p className="text-white/80">
                Manage slots, payments and player communication on a single platform.
              </p>
            </div>
          </li>
        </ul>
      </section>

      {/* Revenue Statistics */}
      <section className="bg-black py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black text-neon mb-6">Revenue Growth Stats</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border border-white/10 rounded-xl">
              <p className="text-5xl font-extrabold text-neon">+25%</p>
              <p className="mt-2 text-white/80">Average weekly bookings increase</p>
            </div>
            <div className="p-6 border border-white/10 rounded-xl">
              <p className="text-5xl font-extrabold text-neon">$15K</p>
              <p className="mt-2 text-white/80">Monthly revenue per turf (avg.)</p>
            </div>
            <div className="p-6 border border-white/10 rounded-xl">
              <p className="text-5xl font-extrabold text-neon">3x</p>
              <p className="mt-2 text-white/80">Growth in user‑generated bookings</p>
            </div>
          </div>
        </div>
      </section>

      {/* Onboarding Form */}
      <section className="max-w-2xl mx-auto py-20 px-4">
        <h2 className="text-4xl font-black text-neon mb-8 text-center">Quick Onboarding</h2>
        <form className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Turf Name"
            className="bg-black border border-white/20 rounded-xl p-4 text-white placeholder-white/50 focus:outline-none focus:border-neon"
          />
          <input
            type="email"
            placeholder="Contact Email"
            className="bg-black border border-white/20 rounded-xl p-4 text-white placeholder-white/50 focus:outline-none focus:border-neon"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="bg-black border border-white/20 rounded-xl p-4 text-white placeholder-white/50 focus:outline-none focus:border-neon"
          />
          <button
            type="submit"
            className="bg-neon text-black font-bold py-3 rounded-xl hover:shadow-[0_0_15px_rgba(0,255,136,0.4)] transition-shadow"
          >
            Submit &amp; Get Started
          </button>
        </form>
      </section>

      {/* Book a Demo CTA */}
      <section className="bg-black py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-black text-neon mb-6">
            Ready to Grow Your Turf?
          </h2>
          <p className="text-white/80 mb-8">
            Book a free demo with our team and see the platform in action.
          </p>
          <a
            href="#"
            className="inline-block bg-neon text-black font-bold py-3 px-8 rounded-xl hover:scale-105 transition-transform"
          >
            Book a Demo
          </a>
        </div>
      </section>
    </main>
  );
}
