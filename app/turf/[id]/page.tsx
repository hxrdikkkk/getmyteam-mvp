"use client";
import Image from 'next/image';
import { useState } from 'react';
import { useParams } from 'next/navigation';

// Mock data for multiple turf venues keyed by ID
const turfDataMap = {
  "1": {
    name: 'Kickoff Arena Premium Football',
    rating: 4.8,
    location: 'HSR Layout, Bengaluru',
    bannerImage: '/football1.jpg',
    pricePerHour: 1500,
    sports: ['Football', 'Rugby'],
    quickInfo: {
      pricePerHour: '₹1,500',
      openingHours: '06:00 – 22:00',
      capacity: '40 players per slot',
      surface: 'Artificial Turf',
    },
    amenities: [
      { name: 'Locker Room', icon: '🚪' },
      { name: 'Floodlights', icon: '💡' },
      { name: 'Water', icon: '💧' },
      { name: 'Shower', icon: '🚿' },
    ],
    gallery: ['/football1.jpg', '/basketball1.jpg', '/football2.jpg'],
    slots: [
      { id: 1, label: 'Today 6 PM – 7 PM' },
      { id: 2, label: 'Today 7 PM – 8 PM' },
      { id: 3, label: 'Tomorrow 8 PM – 9 PM' },
    ],
    reviews: [
      { name: 'Alex', rating: 5, comment: 'Great turf, perfect lighting!' },
      { name: 'Mia', rating: 4, comment: 'Well maintained and clean.' },
      { name: 'Ravi', rating: 5, comment: 'Excellent surface for fast play.' },
    ],
  },
  "2": {
    name: 'The Dugout Multi-Sport Complex',
    rating: 4.7,
    location: 'Whitefield, Bengaluru',
    bannerImage: '/basketball1.jpg',
    pricePerHour: 1200,
    sports: ['Cricket', 'Football'],
    quickInfo: {
      pricePerHour: '₹1,200',
      openingHours: '07:00 – 23:00',
      capacity: '40 players per slot',
      surface: 'Hybrid Turf',
    },
    amenities: [
      { name: 'Cricket Net', icon: '🏏' },
      { name: 'Parking', icon: '🚗' },
      { name: 'Cafe', icon: '☕' },
      { name: 'First Aid', icon: '🚑' },
    ],
    gallery: ['/basketball1.jpg', '/basketball2.jpg', '/football2.jpg'],
    slots: [
      { id: 1, label: 'Today 5 PM – 6 PM' },
      { id: 2, label: 'Today 6 PM – 7 PM' },
      { id: 3, label: 'Tomorrow 7 PM – 8 PM' },
    ],
    reviews: [
      { name: 'Sam', rating: 5, comment: 'Awesome facilities!' },
      { name: 'Lia', rating: 4, comment: 'Great vibe and equipment.' },
    ],
  },
  "3": {
    name: 'Apex Indoor Badminton & Soccer',
    rating: 4.9,
    location: 'Indiranagar, Bengaluru',
    bannerImage: '/football2.jpg',
    pricePerHour: 1800,
    sports: ['Badminton', 'Basketball'],
    quickInfo: {
      pricePerHour: '₹1,800',
      openingHours: '08:00 – 20:00',
      capacity: '40 players per slot',
      surface: 'Hardcourt',
    },
    amenities: [
      { name: 'AC Arena', icon: '❄️' },
      { name: 'Pro Turf', icon: '🏅' },
      { name: 'Showers', icon: '🚿' },
      { name: 'Juice Bar', icon: '🥤' },
    ],
    gallery: ['/football2.jpg', '/basketball2.jpg', '/basketball1.jpg'],
    slots: [
      { id: 1, label: 'Today 9 AM – 10 AM' },
      { id: 2, label: 'Today 10 AM – 11 AM' },
      { id: 3, label: 'Today 11 AM – 12 PM' },
    ],
    reviews: [
      { name: 'Nina', rating: 5, comment: 'Best indoor venue!' },
      { name: 'Carlos', rating: 4, comment: 'Very clean and fast courts.' },
    ],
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
        <span key={`empty-${i}`} className="text-gray-600">&#9734;</span>
      ))}
    </div>
  );
}

export default function TurfDetailPage() {
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);
  const handleBooking = () => {
    if (!selectedSlot) {
      alert('Please select a slot first.');
      return;
    }
    setBookingConfirmed(true);
  };
   const params = useParams();

  const id = String(params.id);

  const turfData =
    turfDataMap[id as keyof typeof turfDataMap] ??
    turfDataMap["1"];

  return (
    <main className="bg-black text-white min-h-screen pt-24 pb-8 px-4 md:px-12 flex flex-col lg:flex-row gap-8 relative">
      {/* Main Content */}
      <section className="flex-1 space-y-8">
        {/* Hero Section */}
        <section className="relative rounded-2xl overflow-hidden bg-black/40 backdrop-blur-xl border border-white/10">
          <img
            src={turfData.bannerImage}
            alt="Turf banner"
            className="w-full h-64 object-cover opacity-80"
          />
          <div className="absolute inset-0 flex flex-col items-start justify-end p-6 space-y-2">
            <h1 className="text-4xl font-bold text-white">{turfData.name}</h1>
            <div className="flex items-center space-x-2">
              <StarRating rating={turfData.rating} />
              <span className="text-neon font-medium">{turfData.rating}</span>
            </div>
            <p className="text-gray-300">{turfData.location}</p>
            <p className="text-gray-300">
              {turfData.sports.join(', ')}
            </p>
          </div>
        </section>

        {/* Quick Info Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(turfData.quickInfo).map(([key, value]) => (
            <div
              key={key}
              className="bg-black/40 backdrop-blur-xl rounded-xl border border-white/10 p-4 text-center"
            >
              <h3 className="text-neon font-medium mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1')}</h3>
              <p className="text-gray-200">{value}</p>
            </div>
          ))}
        </section>

        {/* Amenities Section */}
        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Amenities</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {turfData.amenities.map((amenity) => (
              <div
                key={amenity.name}
                className="bg-black/40 backdrop-blur-xl rounded-xl border border-white/10 flex items-center p-3 space-x-2"
              >
                <span className="text-neon text-xl">{amenity.icon}</span>
                <span className="text-gray-200">{amenity.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Image Gallery */}
        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {turfData.gallery.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`Gallery ${idx + 1}`}
                className="object-cover rounded-xl hover:scale-105 transition-transform duration-200"
              />
            ))}
          </div>
        </section>

        {/* Available Slots */}
        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Available Slots</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {turfData.slots.map((slot) => (
              <button
                key={slot.id}
                onClick={() => setSelectedSlot(slot.id)}
                className={`p-4 rounded-xl border border-white/10 backdrop-blur-xl text-left ${selectedSlot === slot.id
                  ? 'bg-neon/20 border-neon text-neon'
                  : 'bg-black/40 text-gray-200'
                  } hover:bg-neon/10 transition-colors`}
              >
                {slot.label}
              </button>
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Reviews</h2>
          <div className="space-y-4">
            {turfData.reviews.map((rev, idx) => (
              <div
                key={idx}
                className="bg-black/40 backdrop-blur-xl rounded-xl border border-white/10 p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-neon">{rev.name}</span>
                  <StarRating rating={rev.rating} />
                </div>
                <p className="text-gray-300">{rev.comment}</p>
              </div>
            ))}
          </div>
        </section>
      </section>

      {/* Sticky Booking Card */}
      <aside className="lg:w-80 w-full lg:sticky lg:top-24 self-start lg:self-start">
        <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-4">
          <h3 className="text-xl font-bold text-white">{turfData.name}</h3>
          <p className="text-neon font-medium">Price: {turfData.quickInfo.pricePerHour}/hr</p>
          <div>
            <label className="block text-gray-400 mb-1">Selected Slot</label>
            <div className="bg-black/40 rounded-xl p-2 text-gray-200">
              {selectedSlot
                ? turfData.slots.find((s) => s.id === selectedSlot)?.label
                : 'None'}
            </div>
          </div>
          {bookingConfirmed ? (
            <>
              <button className="w-full bg-neon/20 text-neon font-bold border border-neon cursor-default" disabled>
                Booking Confirmed
              </button>
              <p className="text-gray-300 mt-2 text-center">SMS sent to your registered number.</p>
            </>
          ) : (
            <button onClick={handleBooking} className="w-full bg-neon text-black font-semibold py-2 rounded-xl hover:bg-neon/80 transition-colors">
              Book Now
            </button>
          )}
        </div>
      </aside>
    </main>
  );
}
