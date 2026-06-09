"use client";

import { useState } from "react";
import { CheckCircle, ArrowRight, ShieldCheck, TrendingUp, CalendarDays, Sparkles } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function TurfOwnersCTA() {
  const [formData, setFormData] = useState({
    ownerName: "",
    turfName: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.ownerName || !formData.turfName || !formData.phone) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ ownerName: "", turfName: "", phone: "" });
    }, 1500);
  };

  return (
    <section id="turf-owners" className="py-24 relative overflow-hidden bg-black/50 border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon/5 blur-[150px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative glass-panel-neon p-8 md:p-16 rounded-[40px] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.9)] border-neon/20">
          
          {/* Subtle grid pattern inside */}
          <div className="absolute inset-0 grid-bg-overlay opacity-20 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Benefits Content */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="up">
                <div className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-neon mb-6">
                  <Sparkles className="h-3.5 w-3.5" /> For Arena & Turf Partners
                </div>
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase leading-none">
                  Own a Turf? <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon via-emerald-400 to-white drop-shadow-[0_0_20px_rgba(0,255,136,0.15)]">
                    Double your bookings.
                  </span>
                </h2>
                <p className="mt-6 text-base md:text-lg text-white/60 max-w-xl leading-relaxed">
                  List your sports venue on GetMyTeam and connect directly with thousands of active players and local corporate teams looking for slots. Zero listing fees.
                </p>
              </ScrollReveal>

              {/* Value Props list */}
              <div className="mt-10 space-y-6">
                <ScrollReveal direction="up" delay={100} className="flex gap-4 items-start">
                  <div className="p-3 bg-neon/10 border border-neon/30 rounded-2xl text-neon shrink-0">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-white uppercase">45% Booking Uplift</h3>
                    <p className="text-sm text-white/50 mt-1 max-w-md">Our matching system fills empty morning and late-night slots automatically with nearby teams.</p>
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="up" delay={200} className="flex gap-4 items-start">
                  <div className="p-3 bg-neon/10 border border-neon/30 rounded-2xl text-neon shrink-0">
                    <CalendarDays className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-white uppercase">Automated Slot Management</h3>
                    <p className="text-sm text-white/50 mt-1 max-w-md">Free state-of-the-art dashboard to manage online bookings, check-ins, and cash payments.</p>
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="up" delay={300} className="flex gap-4 items-start">
                  <div className="p-3 bg-neon/10 border border-neon/30 rounded-2xl text-neon shrink-0">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-white uppercase">No-Show Protection</h3>
                    <p className="text-sm text-white/50 mt-1 max-w-md">Secure advance digital deposits. Get compensated for late match cancellations automatically.</p>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            {/* Lead Form Card */}
            <div className="lg:col-span-5 w-full">
              <ScrollReveal direction="left" delay={200}>
                <div className="glass-panel p-8 rounded-3xl border-white/10 relative overflow-hidden bg-black/80">
                  
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-neon/10 border border-neon/30 text-neon flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="h-8 w-8" />
                      </div>
                      <h3 className="text-2xl font-black text-white uppercase mb-2">Request Received!</h3>
                      <p className="text-sm text-white/50 leading-relaxed max-w-xs mx-auto">
                        Thank you for reaching out. A GetMyTeam Venue Specialist will contact you within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="border-b border-white/10 pb-4 mb-4">
                        <h3 className="text-xl font-extrabold text-white uppercase">Partner With Us</h3>
                        <p className="text-xs text-white/50 mt-1">Get custom commission pricing options.</p>
                      </div>

                      <div>
                        <label className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-1.5">
                          Owner / Manager Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.ownerName}
                          onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                          placeholder="e.g. Rahul Gupta"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-neon transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-1.5">
                          Arena / Turf Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.turfName}
                          onChange={(e) => setFormData({ ...formData, turfName: e.target.value })}
                          placeholder="e.g. Kickoff Sports Arena"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-neon transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-neon transition-colors"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-4 rounded-xl font-black text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                          isSubmitting
                            ? "bg-white/10 text-white cursor-wait"
                            : "bg-neon text-black hover:bg-neon/90 hover:shadow-[0_0_15px_rgba(0,255,136,0.3)]"
                        }`}
                      >
                        {isSubmitting ? (
                          "Submitting..."
                        ) : (
                          <>
                            Schedule a Callback <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
