import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ShieldCheck, Heart, Sparkles, Compass, Flame, Users, BedDouble } from 'lucide-react';

export default function SeoEditorialGuide() {
  return (
    <section className="py-24 bg-white border-t border-stone-200">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-[#a67c52] font-bold uppercase tracking-[0.25em] text-xs block mb-3">
            The East Pointe Experience Guide
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#2c1e1a] leading-tight mb-6">
            Luxury Lake Cabins Near Kansas City: Where Rustic Soul Meets Refined Comfort
          </h2>
          <p className="text-stone-600 text-lg font-light leading-relaxed">
            Nestled on the serene shoreline of Lake Lafayette in Odessa, Missouri, East Pointe was created for travelers seeking genuine seclusion without sacrificing modern luxury. Located just 35 minutes east of downtown Kansas City along the I-70 corridor, our retreat offers an immediate escape into forested nature and open lake waters.
          </p>
        </div>

        {/* 4 Feature Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <div className="p-8 bg-[#fbf9f5] rounded-sm border border-stone-200/60 hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-[#2c1e1a] text-[#c5a880] flex items-center justify-center mb-6">
              <MapPin size={22} />
            </div>
            <h3 className="font-serif text-xl text-[#2c1e1a] mb-3">Prime KC Location</h3>
            <p className="text-stone-600 text-sm font-light leading-relaxed">
              Only 35 minutes from Kansas City and 32 minutes from the Truman Sports Complex (Chiefs & Royals games), making it the closest premier lake cabin retreat to the metro.
            </p>
          </div>

          <div className="p-8 bg-[#fbf9f5] rounded-sm border border-stone-200/60 hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-[#2c1e1a] text-[#c5a880] flex items-center justify-center mb-6">
              <Sparkles size={22} />
            </div>
            <h3 className="font-serif text-xl text-[#2c1e1a] mb-3">Reclaimed Craftsmanship</h3>
            <p className="text-stone-600 text-sm font-light leading-relaxed">
              Every cabin is built from heritage salvaged woods and sustainable architectural elements, pairing rustic character with high-thread-count linens and chef-grade kitchens.
            </p>
          </div>

          <div className="p-8 bg-[#fbf9f5] rounded-sm border border-stone-200/60 hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-[#2c1e1a] text-[#c5a880] flex items-center justify-center mb-6">
              <Flame size={22} />
            </div>
            <h3 className="font-serif text-xl text-[#2c1e1a] mb-3">Private Lakeside Living</h3>
            <p className="text-stone-600 text-sm font-light leading-relaxed">
              Enjoy private shoreline docks, kayaks, paddleboards, stocked bass fishing, and personal stone fire pits under unpolluted starry night skies.
            </p>
          </div>

          <div className="p-8 bg-[#fbf9f5] rounded-sm border border-stone-200/60 hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-[#2c1e1a] text-[#c5a880] flex items-center justify-center mb-6">
              <Users size={22} />
            </div>
            <h3 className="font-serif text-xl text-[#2c1e1a] mb-3">Events & Reunions</h3>
            <p className="text-stone-600 text-sm font-light leading-relaxed">
              Host intimate lake weddings (up to 50 guests), executive retreats, and family gatherings across our multi-cabin estate with communal campfire grounds.
            </p>
          </div>
        </div>

        {/* Deep Dive 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-[#2c1e1a] text-stone-200 p-8 md:p-14 rounded-sm shadow-xl">
          <div>
            <span className="text-[#c5a880] text-xs font-bold uppercase tracking-[0.2em] block mb-2">
              Why Travelers Choose East Pointe
            </span>
            <h3 className="text-3xl md:text-4xl font-serif text-white mb-6 leading-snug">
              A True Alternative to Crowded Commercial Resorts
            </h3>
            <p className="text-stone-300 text-base font-light leading-relaxed mb-6">
              Unlike crowded commercial resorts or generic vacation rentals, East Pointe is an intimate, private lakeside enclave. Each cabin — from our spacious 10-guest <strong>East Pointe Bayview</strong> to romantic architectural gems like <strong>Aston Harbor</strong>, <strong>Aspire</strong>, <strong>Cedar Pointe</strong>, <strong>Byrd’s Nest</strong>, <strong>Harbor View</strong>, <strong>TreeHaus</strong>, and <strong>RocHaus</strong> — offers its own private setting and distinct character.
            </p>
            <p className="text-stone-300 text-base font-light leading-relaxed mb-8">
              Whether you are cheering on the Chiefs at Arrowhead Stadium, planning a weekend winery tour, exploring Powell Gardens, or celebrating an anniversary by the water, East Pointe is your tranquil home base.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/cabins"
                className="px-8 py-3.5 bg-[#c5a880] text-[#2c1e1a] font-bold uppercase tracking-wider text-xs rounded-sm hover:bg-white transition-colors"
              >
                Explore All 8 Cabins
              </Link>
              <Link
                to="/gather"
                className="px-8 py-3.5 border border-stone-400 text-white font-bold uppercase tracking-wider text-xs rounded-sm hover:bg-white hover:text-[#2c1e1a] transition-colors"
              >
                Plan a Group Event
              </Link>
            </div>
          </div>

          {/* Quick Travel Benchmarks Box */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-sm">
            <h4 className="font-serif text-xl text-white mb-6 border-b border-white/10 pb-3">
              Strategic Travel Distances from East Pointe
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-stone-300 text-sm">Downtown Kansas City (Power & Light, River Market)</span>
                <span className="font-bold text-[#c5a880] text-sm shrink-0 ml-4">35 Min</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-stone-300 text-sm">Arrowhead & Kauffman Stadiums (Chiefs & Royals)</span>
                <span className="font-bold text-[#c5a880] text-sm shrink-0 ml-4">32 Min</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-stone-300 text-sm">Powell Gardens (Botanical Garden & Events)</span>
                <span className="font-bold text-[#c5a880] text-sm shrink-0 ml-4">15 Min</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-stone-300 text-sm">Kansas City International Airport (MCI)</span>
                <span className="font-bold text-[#c5a880] text-sm shrink-0 ml-4">40 Min</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-stone-300 text-sm">Columbia & St. Louis, Missouri (I-70 Corridor)</span>
                <span className="font-bold text-[#c5a880] text-sm shrink-0 ml-4">Direct Access</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="block text-xs uppercase tracking-wider text-stone-400">Direct Contact</span>
                <span className="font-bold text-white text-sm">(816) 255-8683</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-stone-400">Reservations</span>
                <span className="font-bold text-white text-sm">nick@eastpointekc.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
