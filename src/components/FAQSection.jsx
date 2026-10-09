import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Phone, Mail, Calendar, Compass, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ_ITEMS = [
  {
    category: 'location',
    q: 'Where is East Pointe located and how far is it from Kansas City?',
    a: 'East Pointe is located directly on Lake Lafayette in Odessa, Missouri (Zip: 64076). We are conveniently located just 35 minutes east of downtown Kansas City via I-70 East, 32 minutes from the Truman Sports Complex (Arrowhead & Kauffman Stadiums), and 40 minutes from Kansas City International Airport (MCI). You get complete lakeside wilderness and tranquility with effortless city access.'
  },
  {
    category: 'cabins',
    q: 'How many cabins does East Pointe have and what is the maximum group size?',
    a: 'We offer 8 unique luxury cabins: East Pointe Bayview, Aston Harbor, Aspire, Cedar Pointe, Byrd\'s Nest, Harbor View, TreeHaus, and RocHaus. Capacities range from intimate 2-person romantic retreats up to our 4-bedroom Bayview cabin which comfortably sleeps 10 guests. For family reunions, weddings, or corporate retreats, you can reserve multiple cabins to host larger groups of up to 50+ guests.'
  },
  {
    category: 'amenities',
    q: 'What amenities are included in each cabin?',
    a: 'Every cabin is equipped with high-speed WiFi, smart TVs with streaming capability, fully stocked chef\'s kitchens or kitchenettes (refrigerator, stove, cookware, drip & pour-over coffee bar), luxury linens and plush towels, private outdoor fire pits with firewood, BBQ charcoal/gas grills, central heating and air conditioning, keyless smart locks for seamless self check-in, and private lake access.'
  },
  {
    category: 'booking',
    q: 'How do I book a stay and what are check-in / check-out times?',
    a: 'You can book directly by calling our concierge team at (816) 255-8683 or emailing nick@eastpointekc.com. Check-in is at 3:00 PM and check-out is at 11:00 AM. We utilize contactless smart locks, so you receive your unique digital keypad code prior to arrival for effortless entry at any hour. East Pointe Family Members also enjoy complimentary early check-in and late check-out privileges.'
  },
  {
    category: 'events',
    q: 'Can East Pointe host weddings, corporate retreats, or family reunions?',
    a: 'Yes! East Pointe is one of the premier intimate lakefront event destinations in the Kansas City metro area. We specialize in boutique weddings of up to 50 guests, executive leadership retreats, milestone anniversaries, and multi-cabin family gatherings. We offer scenic lakefront ceremony points, bridal suites, and communal gathering spaces with fire pits.'
  },
  {
    category: 'activities',
    q: 'What outdoor and water activities are available on-site?',
    a: 'Guests enjoy direct water access for lake swimming, kayaking, canoeing, and freshwater dock fishing (bass, catfish, crappie). On land, explore scenic walking and hiking trails around Lake Lafayette, evening stargazing around our cedar-stocked fire pits, lawn games, and nearby attractions like Powell Gardens (15 min) and historic downtown Odessa.'
  },
  {
    category: 'cabins',
    q: 'Are pets allowed at East Pointe cabins?',
    a: 'Select cabins in our collection are pet-friendly for well-behaved dogs with prior notice and a nominal pet fee. Please let us know when inquiring at (816) 255-8683 or nick@eastpointekc.com so we can assign you to one of our designated pet-friendly luxury units.'
  },
  {
    category: 'location',
    q: 'Is East Pointe open year-round for winter getaways?',
    a: 'Yes, East Pointe is open all 365 days of the year! Our cabins are fully winterized with modern central heating, warm rustic fireplaces/stoves, and cozy blankets. Winter at Lake Lafayette offers serene snowy lake views, crisp peaceful woods, and the coziest cabin escape just outside Kansas City.'
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'location', label: 'Location & Travel' },
    { id: 'cabins', label: 'Cabins & Stays' },
    { id: 'amenities', label: 'Amenities' },
    { id: 'booking', label: 'Booking & Policies' },
    { id: 'events', label: 'Weddings & Events' },
    { id: 'activities', label: 'Activities' },
  ];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesQuery =
      searchQuery === '' ||
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section className="py-28 bg-[#fbf9f5] border-t border-stone-200" id="faq">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#e9e0d1] text-[#2c1e1a] rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <HelpCircle size={14} className="text-[#a67c52]" />
            Frequently Asked Questions
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2c1e1a] mb-6 leading-tight">
            Everything You Need To Know About East Pointe
          </h2>
          <p className="text-stone-600 text-lg font-light leading-relaxed">
            Planning your getaway near Kansas City? Here are answers to the most common questions about our cabins, location, amenities, and booking.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-[#2c1e1a] text-[#f5f0e6] shadow-md'
                  : 'bg-white text-stone-600 hover:bg-[#eae2d5] border border-stone-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-sm border border-stone-200/80 shadow-sm overflow-hidden transition-all duration-300 hover:border-[#a67c52]/50"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full py-6 px-7 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-[#a67c52]/30"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg md:text-xl text-[#2c1e1a] font-medium leading-snug">
                    {faq.q}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-[#2c1e1a] text-white rotate-180'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-7 pb-6 pt-1 text-stone-600 font-light leading-relaxed text-base border-t border-stone-100">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Concierge Callout for genuine leads */}
        <div className="mt-14 p-8 bg-[#2c1e1a] text-[#f5f0e6] rounded-sm flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="text-[#c5a880] text-xs font-bold uppercase tracking-[0.2em] block mb-1">
              Have a Specific Question or Custom Request?
            </span>
            <h3 className="font-serif text-2xl text-white">
              Speak Directly with Our Lakeside Host
            </h3>
            <p className="text-stone-300 text-sm mt-1">
              Available 7 days a week to help tailor your perfect Kansas City cabin escape.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="tel:+18162558683"
              className="px-6 py-3 bg-[#c5a880] text-[#2c1e1a] font-bold uppercase tracking-wider text-xs rounded-sm hover:bg-white transition-colors flex items-center gap-2"
            >
              <Phone size={14} /> (816) 255-8683
            </a>
            <Link
              to="/contact"
              className="px-6 py-3 border border-stone-400 text-white font-bold uppercase tracking-wider text-xs rounded-sm hover:bg-white hover:text-[#2c1e1a] transition-colors flex items-center gap-2"
            >
              <Mail size={14} /> Send Inquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
