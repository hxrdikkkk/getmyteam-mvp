"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
    }, 2000);
  };

  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute bottom-0 right-0 h-[300px] w-[300px] bg-neon/5 blur-[100px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Footer Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 text-2xl font-black tracking-tighter text-white">
              <span className="h-3 w-3 rounded-full bg-neon"></span>
              GETMY<span className="text-neon">TEAM</span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed max-w-sm">
              The premier hyper-local matchmaking and venue booking platform for sports teams, individual players, and turf arenas.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {/* Instagram */}
              <a href="#" className="p-2.5 bg-white/5 border border-white/5 hover:border-neon hover:text-neon rounded-full transition-colors text-white/70" aria-label="Instagram">
                <svg className="h-4 w-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              {/* Twitter / X */}
              <a href="#" className="p-2.5 bg-white/5 border border-white/5 hover:border-neon hover:text-neon rounded-full transition-colors text-white/70" aria-label="Twitter">
                <svg className="h-4 w-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
              {/* Facebook */}
              <a href="#" className="p-2.5 bg-white/5 border border-white/5 hover:border-neon hover:text-neon rounded-full transition-colors text-white/70" aria-label="Facebook">
                <svg className="h-4 w-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              {/* Youtube */}
              <a href="#" className="p-2.5 bg-white/5 border border-white/5 hover:border-neon hover:text-neon rounded-full transition-colors text-white/70" aria-label="Youtube">
                <svg className="h-4 w-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/>
                  <path d="m10 15 5-3-5-3z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column 1 */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-black text-white uppercase tracking-widest">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/need-players" className="text-white/60 hover:text-neon transition-colors">Find Matches</Link></li>
              <li><Link href="/find-players" className="text-white/60 hover:text-neon transition-colors">Recruit Players</Link></li>
              <li><Link href="/book-turf" className="text-white/60 hover:text-neon transition-colors">Book Arenas</Link></li>
              <li><Link href="/turf-owners" className="text-white/60 hover:text-neon transition-colors">For Turf Owners</Link></li>
            </ul>
          </div>


          {/* Quick Links Column 2 */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-black text-white uppercase tracking-widest">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="text-white/60 hover:text-neon transition-colors">About Us</a></li>
              <li><a href="#" className="text-white/60 hover:text-neon transition-colors">Press Kit</a></li>
              <li><a href="#" className="text-white/60 hover:text-neon transition-colors">Safety Guides</a></li>
              <li><a href="#" className="text-white/60 hover:text-neon transition-colors">Support Help</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs font-black text-white uppercase tracking-widest">Stay Updated</h4>
            <p className="text-xs text-white/50 leading-relaxed">
              Subscribe to get notified about local match requests and special turf deals in your city.
            </p>
            
            {/* Newsletter input form */}
            <form onSubmit={handleSubscribe} className="mt-2">
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs font-bold text-neon bg-neon/10 border border-neon/20 px-4 py-3 rounded-xl">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>Subscribed! Watch your inbox.</span>
                </div>
              ) : (
                <div className="flex bg-white/5 border border-white/10 rounded-xl overflow-hidden p-1.5 focus-within:border-neon transition-colors">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="bg-transparent border-0 outline-none text-xs text-white px-3 py-2 placeholder-white/30 w-full"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-neon hover:bg-neon/90 text-black rounded-lg transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-10 text-xs text-white/40 font-semibold">
          <p>© {new Date().getFullYear()} GetMyTeam. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neon transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neon transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-neon transition-colors">Cookies Settings</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
