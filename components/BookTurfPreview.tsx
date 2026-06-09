"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import { Star, MapPin, Clock, ArrowRight, Check } from "lucide-react";

interface TurfArena {
  id: string;
  name: string;
  location: string;
  distance: string;
  price: string;
  rating: number;
  image: string;
  amenities: string[];
  slots: string[];
  sports: string[];
}

export default function BookTurfPreview() {
  const [selectedTurfSlots, setSelectedTurfSlots] = useState<Record<string, string>>({});
  const [bookingStatus, setBookingStatus] = useState<Record<string, "idle" | "booking" | "booked">>({});

  const arenas: TurfArena[] = [
    {
      id: "1",
      name: "Kickoff Arena Premium Football",
      location: "HSR Layout, Bengaluru",
      distance: "1.2 km",
      price: "₹1,500/hr",
      rating: 4.8,
      image: "/football1.jpg",
      amenities: ["Locker Room", "Floodlights", "Water", "Shower"],
      slots: ["06:00 PM", "07:30 PM", "09:00 PM"],
      sports: ["Football", "Rugby"],
    },
    {
      id: "2",
      name: "The Dugout Multi-Sport Complex",
      location: "Whitefield, Bengaluru",
      distance: "2.8 km",
      price: "₹1,200/hr",
      rating: 4.7,
      image: "/basketball1.jpg",
      amenities: ["Cricket Net", "Parking", "Cafe", "First Aid"],
      slots: ["07:00 AM", "06:00 PM", "08:30 PM"],
      sports: ["Cricket", "Football"],
    },
    {
      id: "3",
      name: "Apex Indoor Badminton & Soccer",
      location: "Indiranagar, Bengaluru",
      distance: "3.5 km",
      price: "₹1,800/hr",
      rating: 4.9,
      image: "/football2.jpg",
      amenities: ["AC Arena", "Pro Turf", "Showers", "Juice Bar"],
      slots: ["05:00 PM", "08:00 PM", "10:00 PM"],
      sports: ["Badminton", "Basketball"],
    },
  ];

  const handleSlotSelect = (turfId: string, slot: string) => {
    // Only update slot if we are in idle state
    if (bookingStatus[turfId] !== "booked") {
      setSelectedTurfSlots((prev) => ({
        ...prev,
        [turfId]: slot,
      }));
    }
  };

  const handleBook = (turfId: string) => {
    const activeSlot = selectedTurfSlots[turfId];
    if (!activeSlot) return;

    setBookingStatus((prev) => ({
      ...prev,
      [turfId]: "booking",
    }));

    setTimeout(() => {
      setBookingStatus((prev) => ({
        ...prev,
        [turfId]: "booked",
      }));
    }, 1200);
  };

  return (
    <section id="book-turf" className="py-24 relative overflow-hidden bg-black">
      {/* Glow Effect */}
      <div className="absolute bottom-0 left-[10%] h-[500px] w-[500px] rounded-full bg-neon/5 blur-[130px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <ScrollReveal direction="up" className="mb-16">
          <span className="text-sm font-bold tracking-widest text-neon uppercase">INSTANT ARENA RESERVATION</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase mt-2">
            Book Premium <span className="text-neon">Turfs</span>
          </h2>
          <p className="mt-4 text-base text-white/50 max-w-2xl">
            Choose from highly-rated arenas with professional grades, floodlights, and premium amenities. Secure your slot instantly with real-time checkout.
          </p>
        </ScrollReveal>

        {/* Arenas Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {arenas.map((turf, idx) => {
            const currentSelectedSlot = selectedTurfSlots[turf.id] || "";
            const currentStatus = bookingStatus[turf.id] || "idle";

            return (
              <Link href="/turf/1" key={turf.id}>
                <ScrollReveal
                  direction="up"
                  delay={idx * 150}
                  className="group flex flex-col justify-between glass-panel rounded-3xl overflow-hidden neon-glow-hover h-full cursor-pointer"
                >
                  <div>
                    {/* Image wrapper */}
                    <div className="relative h-52 w-full overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-10" />

                      {/* Badge */}
                      <div className="absolute top-4 left-4 z-20 flex gap-1.5">
                        {turf.sports.map((sport) => (
                          <span key={sport} className="text-[10px] font-black text-black bg-neon px-2.5 py-1 rounded-full uppercase tracking-wider">
                            {sport}
                          </span>
                        ))}
                      </div>

                      <Image
                        src={turf.image}
                        alt={turf.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Body Content */}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-extrabold text-white uppercase group-hover:text-neon transition-colors duration-300">
                          {turf.name}
                        </h3>
                      </div>

                      {/* Meta details */}
                      <div className="flex items-center gap-4 text-xs text-white/60 mb-5 font-semibold">
                        <span className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-neon text-neon" /> {turf.rating}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-neon" /> {turf.distance}
                        </span>
                      </div>

                      {/* Amenities Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {turf.amenities.map((amenity) => (
                          <span key={amenity} className="text-[10px] font-bold text-white/40 bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                            {amenity}
                          </span>
                        ))}
                      </div>

                      {/* Time Slot Picker */}
                      <div className="mb-6">
                        <span className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-2.5">
                          SELECT AVAILABLE SLOT FOR TODAY
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {turf.slots.map((slot) => {
                            const isSelected = currentSelectedSlot === slot;
                            return (
                              <button
                                key={slot}
                                onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleSlotSelect(turf.id, slot); }}
                                disabled={currentStatus === "booked"}
                                className={`py-2 px-1 text-center rounded-xl text-xs font-black transition-all ${isSelected
                                  ? "bg-neon text-black font-extrabold border border-neon"
                                  : currentStatus === "booked"
                                    ? "bg-white/2 text-white/20 border border-white/5 cursor-not-allowed"
                                    : "bg-white/5 text-white/70 border border-white/5 hover:border-white/20 hover:text-white"
                                  }`}
                              >
                                <Clock className="h-3 w-3 inline mr-1 -mt-0.5" />
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer and Reserve Button */}
                  <div className="p-6 pt-0 mt-auto border-t border-white/5">
                    <div className="flex items-center justify-between py-4 mb-2">
                      <div>
                        <span className="text-[10px] font-bold text-white/40 uppercase block">Hourly Price</span>
                        <span className="text-lg font-black text-white">{turf.price}</span>
                      </div>
                      {currentSelectedSlot && (
                        <div className="text-right">
                          <span className="text-[10px] font-bold text-white/40 uppercase block">Selected Slot</span>
                          <span className="text-sm font-black text-neon">{currentSelectedSlot}</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleBook(turf.id); }}
                      disabled={!currentSelectedSlot || currentStatus !== "idle"}
                      className={`w-full py-3.5 rounded-xl font-black text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 ${currentStatus === "booked"
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default"
                        : currentStatus === "booking"
                          ? "bg-white/20 text-white cursor-wait border border-white/10"
                          : currentSelectedSlot
                            ? "bg-neon text-black cursor-pointer hover:shadow-[0_0_15px_rgba(0,255,136,0.3)]"
                            : "bg-white/5 text-white/30 border border-white/5 cursor-not-allowed"
                        }`}
                    >
                      {currentStatus === "booked" ? (
                        <>
                          <Check className="h-4 w-4" /> Booking Confirmed! Check SMS
                        </>
                      ) : currentStatus === "booking" ? (
                        "Processing Payment..."
                      ) : currentSelectedSlot ? (
                        <>
                          Reserve Slot Now <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        "Select a Time Slot"
                      )}
                    </button>
                  </div>
                </ScrollReveal>
              </Link>
            );
          })}
        </div>

        {/* View All Arenas Button */}
        <ScrollReveal direction="up" delay={300} className="mt-12 text-center">
          <button className="px-8 py-3.5 rounded-full border border-white/10 hover:border-white/30 text-xs font-bold uppercase tracking-wider text-white hover:text-neon transition-all bg-black/45">
            View All Local Turf Arenas
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
