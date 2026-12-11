import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  Car,
  Plane,
  Compass,
  Navigation,
  Sparkles,
  Wind,
  Shield,
  Users,
  Anchor,
  Fish,
  Bed
} from 'lucide-react';
import ContactSection from '../components/ContactSection';
import FAQSection from '../components/FAQSection';
import SeoEditorialGuide from '../components/SeoEditorialGuide';
import RealisticPineTree from '../components/RealisticPineTree';
import { useHomePage, useTestimonials, resolveImage } from '../data/siteContent';
import { getIcon } from '../components/iconMap';

export default function Home() {
  const [isHovered, setIsHovered] = useState(false);
  const carouselRef = useRef(null);
  const homeData = useHomePage();
  const testimonials = useTestimonials();

  const hero = homeData?.hero;
  const philosophy = homeData?.philosophy;
  const carouselItems = homeData?.carouselItems;
  const immersive = homeData?.immersiveSection;
  const experiences = homeData?.experiences;
  const locationSection = homeData?.locationSection;
  const standardSection = homeData?.standardSection;
  const cta = homeData?.ctaSection;
  const testimonialsHeader = homeData?.testimonialsHeader;

  // Fallback / default cards for Collection Carousel
  const defaultCards = [
    {
      id: 1,
      title: "The Collection",
      desc: "Discover our hand-picked portfolio of luxury cabins, each offering unique architecture and premium amenities.",
      linkUrl: "/cabins",
      image: "https://cdn.sanity.io/images/jlknt03a/production/13c343096d4220bc58f44d4bd804f5f613f93dd8-1080x720.avif",
      icon: "Bed"
    },
    {
      id: 2,
      title: "Comfort & Ease",
      desc: "From chef's kitchens to high-speed wifi, we've curated every detail to make your stay effortless.",
      linkUrl: "/comfort",
      image: "https://cdn.sanity.io/images/jlknt03a/production/6cf5a870eb930e1e6c1f38ba71570a007dba6813-1080x720.avif",
      icon: "UtensilsCrossed"
    },
    {
      id: 3,
      title: "Gather Together",
      desc: "Spaces designed for connection. Large dining tables, fire pits, and game rooms for making memories.",
      linkUrl: "/gather",
      image: "https://cdn.sanity.io/images/jlknt03a/production/e7fbe6123fee00465f25c74dc47d9004280b08a5-500x500-jpg",
      icon: "Users"
    },
    {
      id: 4,
      title: "Explore Nature",
      desc: "Hiking trails, alpine lakes, and hidden waterfalls await just minutes from your doorstep.",
      linkUrl: "/beyond",
      image: "https://cdn.sanity.io/images/jlknt03a/production/a408b119d3d919212188257c4c2500593aeeae1b-765x685-avif",
      icon: "Compass"
    }
  ];

  const cards = (carouselItems && carouselItems.length > 0 ? carouselItems : defaultCards).map((c, i) => ({
    ...c,
    id: c._key || c.id || i,
    title: c.title || defaultCards[i % defaultCards.length]?.title,
    description: c.description || c.desc || defaultCards[i % defaultCards.length]?.desc,
    linkUrl: c.linkUrl || c.link || defaultCards[i % defaultCards.length]?.linkUrl,
    image: resolveImage(c.image || c.img, defaultCards[i % defaultCards.length]?.image),
    icon: typeof c.icon === 'string' ? getIcon(c.icon) : (c.icon || Bed)
  }));

  // Curated experiences
  const defaultExpItems = [
    {
      category: "Adventure",
      title: "Anglers Haven",
      description: "A quiet cove just a short walk from the house.",
      image: "https://cdn.sanity.io/images/jlknt03a/production/bf8aeb16d94a5f0fba3fdfebd16b4147c416833f-612x407-jpg",
      icon: Fish
    },
    {
      category: "Relaxation",
      title: "Lake Activities",
      description: "Swimming, kayaking, or simply enjoying family fun by the water.",
      image: "https://cdn.sanity.io/images/jlknt03a/production/460dd219a8eca16866826c4d73a81fe89e5f6cde-2355x1239-avif",
      icon: Anchor
    },
    {
      category: "Tranquility",
      title: "Rest & Relaxation",
      description: "Peaceful moments fishing by the lake or reading on the dock.",
      image: "https://cdn.sanity.io/images/jlknt03a/production/9c5bc16771375ee94ba8a733262dba93582bd37d-2000x1000-avif",
      icon: Fish
    }
  ];

  const expItems = experiences?.items && experiences.items.length > 0
    ? experiences.items.map((item, idx) => ({
        ...item,
        image: resolveImage(item.image, defaultExpItems[idx % defaultExpItems.length]?.image),
        icon: typeof item.icon === 'string' ? getIcon(item.icon) : (item.icon || Sparkles)
      }))
    : defaultExpItems;

  // Distances list
  const distances = locationSection?.distances && locationSection.distances.length > 0
    ? locationSection.distances.map((dist) => ({
        ...dist,
        icon: typeof dist.icon === 'string' ? getIcon(dist.icon) : (dist.icon || Car)
      }))
    : [
        { time: "35 Mins", destination: "Downtown Kansas City", icon: Car },
        { time: "2.5 Hours", destination: "St. Louis", icon: Car },
        { time: "40 Mins", destination: "MCI Airport", icon: Plane },
        { time: "32 Mins", destination: "Truman Sports Complex", icon: Car },
        { time: "25 Mins", destination: "Warrensburg", icon: Car },
        { time: "15 Mins", destination: "Powell Gardens", icon: Car }
      ];

  // The East Pointe Standard Pillars
  const defaultStandards = [
    { title: "5-Star Service", description: "24/7 Concierge & Support", icon: Star },
    { title: "Fresh Air", description: "Secluded Private Locations", icon: Wind },
    { title: "Secure & Safe", description: "Smart Locks & Security", icon: Shield },
    { title: "Family Ready", description: "Games, Cribs & More", icon: Users }
  ];

  const standardItems = (standardSection?.items && standardSection.items.length > 0)
    ? standardSection.items
    : (homeData?.amenitiesPreview?.items && homeData.amenitiesPreview.items.length > 0)
      ? homeData.amenitiesPreview.items
      : defaultStandards;

  const standardPillars = standardItems.map((item, idx) => ({
    ...item,
    icon: typeof item.icon === 'string' ? getIcon(item.icon) : (item.icon || defaultStandards[idx % 4]?.icon || Star)
  }));

  // Carousel Infinite Scroll Engine
  useEffect(() => {
    if (carouselRef.current) {
      const container = carouselRef.current;
      if (container.scrollLeft === 0 && container.scrollWidth > 0) {
        container.scrollLeft = container.scrollWidth / 3;
      }
    }
  }, []);

  useEffect(() => {
    let animId;
    const scrollStep = () => {
      if (!carouselRef.current) return;
      const el = carouselRef.current;
      const third = el.scrollWidth / 3;
      if (!isHovered) {
        el.scrollLeft += 1;
      }
      if (el.scrollLeft >= third * 2) {
        el.scrollLeft -= third;
      } else if (el.scrollLeft <= 5) {
        el.scrollLeft += third;
      }
      animId = requestAnimationFrame(scrollStep);
    };
    animId = requestAnimationFrame(scrollStep);
    return () => cancelAnimationFrame(animId);
  }, [isHovered]);

  const handleManualScroll = (direction) => {
    if (!carouselRef.current) return;
    const el = carouselRef.current;
    const third = el.scrollWidth / 3;
    const step = window.innerWidth < 768 ? window.innerWidth * 0.85 : window.innerWidth * 0.3;

    if (direction === "left") {
      if (el.scrollLeft < third) el.scrollLeft += third;
      el.scrollBy({ left: -step, behavior: "smooth" });
    } else {
      if (el.scrollLeft >= third * 2) el.scrollLeft -= third;
      el.scrollBy({ left: step, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <div className="relative h-screen w-full overflow-hidden">
        {hero?.backgroundVideoUrl ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={resolveImage(hero?.image, "/Home/LandingImage.avif")}
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={hero.backgroundVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <img
            src={resolveImage(hero?.image, "/Home/LandingImage.avif")}
            alt="Luxury lake cabin with stunning views at East Pointe near Kansas City, Missouri"
            className="absolute inset-0 w-full h-full object-cover animate-scale-in"
          />
        )}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/20" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4 animate-fade-in-up">
          {hero?.badge && (
            <span className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-4 bg-primary/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-accent/20">
              {hero.badge}
            </span>
          )}
          <div className="relative inline-block">
            {/* Realistic Shaded Plush Santa Hat perched on the Hero Headline */}
            <svg
              aria-hidden="true"
              viewBox="0 0 96 76"
              fill="none"
              className="absolute -top-6 -left-4 sm:-top-8 sm:-left-6 md:-top-12 md:-left-8 w-12 h-10 sm:w-16 sm:h-14 md:w-24 md:h-20 -rotate-12 pointer-events-none z-20 drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
            >
              <defs>
                <linearGradient id="ep-hero-hat-velvet" x1="16" y1="12" x2="72" y2="54" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#EF4444" />
                  <stop offset="48%" stopColor="#DC2626" />
                  <stop offset="100%" stopColor="#7F1D1D" />
                </linearGradient>
                <radialGradient id="ep-hero-hat-fur" cx="45%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="75%" stopColor="#F5F0E6" />
                  <stop offset="100%" stopColor="#D4C5B0" />
                </radialGradient>
              </defs>
              <path
                d="M14 54C16 26 38 10 66 14C76 15.5 82 22 83 30L64 54H14Z"
                fill="url(#ep-hero-hat-velvet)"
              />
              <path
                d="M24 46C28 28 42 18 59 19C50 23 39 33 34 48L24 46Z"
                fill="#FCA5A5"
                opacity="0.32"
              />
              <path
                d="M54 22C63 23 68 29 66 37"
                stroke="#7F1D1D"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.55"
              />
              <circle cx="83" cy="31" r="8.5" fill="url(#ep-hero-hat-fur)" stroke="#D4C5B0" strokeWidth="1" />
              <rect
                x="9"
                y="49"
                width="60"
                height="16"
                rx="8"
                fill="url(#ep-hero-hat-fur)"
                stroke="#D4C5B0"
                strokeWidth="1.2"
              />
            </svg>
            <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 tracking-tight drop-shadow-lg">
              {hero?.title || "East Pointe"}
            </h1>
          </div>
          <p className="text-xl md:text-2xl font-light tracking-widest text-stone-100 drop-shadow-md max-w-2xl mx-auto uppercase">
            {hero?.subtitle || "Lake Cabin Experience"}
          </p>
          {(hero?.ctaText || hero?.ctaLink) && (
            <Link
              to={hero?.ctaLink || "/cabins"}
              className="mt-8 px-10 py-4 bg-accent hover:bg-white text-primary font-bold text-xs uppercase tracking-[0.25em] transition-all duration-300 shadow-2xl hover:shadow-accent/40 hover:-translate-y-0.5"
            >
              {hero?.ctaText || "Explore Cabins"}
            </Link>
          )}
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <ChevronDown className="text-white/80 w-10 h-10" strokeWidth={1} />
        </div>

        {/* Realistic Botanical Winter Pine Trees + Hidden Gift Easter Egg */}
        <div className="hidden sm:flex items-end gap-2 absolute bottom-0 left-16 md:left-24 z-20">
          <RealisticPineTree className="w-24 h-32 md:w-36 md:h-48" />
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('eastpointe:open-gift'))}
            aria-label="Open East Pointe secret Christmas gift"
            className="mb-1 cursor-pointer group focus:outline-none transition-transform duration-300 hover:-translate-y-1"
          >
            <svg
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 md:w-10 md:h-10 drop-shadow-md"
            >
              <defs>
                <linearGradient id="ep-gift-box-red" x1="6" y1="14" x2="36" y2="38" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#EF4444" />
                  <stop offset="100%" stopColor="#991B1B" />
                </linearGradient>
                <linearGradient id="ep-gift-ribbon-gold" x1="16" y1="8" x2="26" y2="38" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="100%" stopColor="#D97706" />
                </linearGradient>
              </defs>
              <ellipse cx="21" cy="39" rx="16" ry="3" fill="#2C1E1A" opacity="0.45" />
              <rect x="6" y="17" width="30" height="21" rx="2.5" fill="url(#ep-gift-box-red)" />
              <rect x="4" y="12" width="34" height="6.5" rx="2" fill="#DC2626" stroke="#991B1B" strokeWidth="0.6" />
              <rect x="18.5" y="12" width="5" height="26" fill="url(#ep-gift-ribbon-gold)" />
              <rect x="6" y="24" width="30" height="4.5" fill="url(#ep-gift-ribbon-gold)" />
              <path
                d="M21 12C17 6 11 7 13 11.5C14.5 13 18.5 12.5 21 12ZM21 12C25 6 31 7 29 11.5C27.5 13 23.5 12.5 21 12Z"
                fill="#FBBF24"
                stroke="#B45309"
                strokeWidth="0.8"
              />
            </svg>
          </button>
        </div>

        <RealisticPineTree
          className="hidden sm:block absolute bottom-0 right-16 md:right-24 z-20 w-24 h-32 md:w-32 md:h-44"
          ariaLabel="Snowy Christmas spruce — click for a holiday surprise"
        />
      </div>

      {/* 2. OUR PHILOSOPHY */}
      <section className="py-24 md:py-32 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <span className="text-accent text-sm font-bold uppercase tracking-[0.2em] mb-6 block">
            {philosophy?.badge || philosophy?.label || "Our Philosophy"}
          </span>
          <h2 className="text-3xl md:text-6xl font-serif text-primary mb-10 leading-tight">
            {philosophy?.title || "Discover the"}{" "}
            <span className="italic text-secondary">
              {philosophy?.highlightedText || "perfect lake escape"}
            </span>
          </h2>
          <div className="w-24 h-[1px] bg-secondary mx-auto mb-10" />
          <p className="text-stone-500 text-lg md:text-xl leading-relaxed mb-12 w-full mx-auto px-4">
            {philosophy?.description ||
              philosophy?.body ||
              "Welcome to EastPointe At EastPointe, the land, the environment, and our faith in GOD mean everything to us. Our cabins are intentionally built using reclaimed and recycled wood and materials. This rustic style is by design. We believe there is beauty in imperfection. While you're here, take time to slow down. Walk the roads, visit the lake, and enjoy the peaceful surroundings. Most of all, we hope your time here brings you peace, rest, and a chance to reconnect with what matters most. Thank you for being part of the EastPointe story."}
          </p>
          <Link
            to={philosophy?.linkUrl || "/cabins"}
            className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs hover:text-secondary transition-colors border-b border-primary hover:border-secondary pb-1"
          >
            {philosophy?.linkText || "Explore Our Philosophy"}
          </Link>
        </div>
      </section>

      {/* 3. CARD SLIDER / CAROUSEL */}
      <section className="bg-stone-50 py-24 overflow-hidden relative group">
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Left / Right Control Buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleManualScroll("left");
            }}
            className="absolute left-4 md:left-10 top-1/2 transform -translate-y-1/2 z-20 bg-white/90 text-primary p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-white"
            aria-label="Scroll Left"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleManualScroll("right");
            }}
            className="absolute right-4 md:right-10 top-1/2 transform -translate-y-1/2 z-20 bg-white/90 text-primary p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-white"
            aria-label="Scroll Right"
          >
            <ChevronRight size={28} />
          </button>

          {/* Carousel Track */}
          <div ref={carouselRef} className="flex overflow-x-hidden scrollbar-hide">
            {[...Array(3)].map((_, setIdx) => (
              <div key={setIdx} className="flex shrink-0 items-stretch">
                {cards.map((card, itemIdx) => {
                  const IconComp = typeof card.icon === 'string' ? getIcon(card.icon) : card.icon || Sparkles;
                  return (
                    <div key={`${setIdx}-${itemIdx}`} className="w-[85vw] md:w-[30vw] flex-shrink-0 px-4">
                      <Link
                        to={card.linkUrl || card.link || "/cabins"}
                        className="group/card block h-full bg-white shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 rounded-sm overflow-hidden"
                        draggable="false"
                      >
                        <div className="h-80 overflow-hidden relative">
                          <img
                            src={resolveImage(card.image || card.img)}
                            alt={card.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                            draggable="false"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-primary/10 group-hover/card:bg-transparent transition-colors" />
                        </div>
                        <div className="p-10 relative">
                          <div className="absolute -top-8 right-8 bg-white border border-stone-200 text-primary p-4 rounded-full shadow-lg group-hover/card:bg-primary group-hover/card:text-white group-hover/card:border-primary transition-colors duration-300">
                            <IconComp size={24} />
                          </div>
                          <h3 className="text-2xl font-serif text-primary mb-4">{card.title}</h3>
                          <p className="text-stone-500 mb-8 leading-relaxed line-clamp-3">
                            {card.description || card.desc}
                          </p>
                          <span className="text-secondary text-xs font-bold uppercase tracking-widest group-hover/card:underline">
                            Explore
                          </span>
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE SURROUNDINGS (BEYOND THE CABIN) */}
      <section className="py-0">
        <div className="flex flex-col md:flex-row w-full">
          <div className="md:w-1/2">
            <img
              src={resolveImage(immersive?.mapImage, "/Map.avif")}
              alt="Aerial view of East Pointe luxury cabin property and lake grounds at Lake Lafayette, Odessa Missouri"
              className="w-full h-full object-cover block"
              loading="lazy"
            />
          </div>
          <div className="md:w-1/2 bg-primary text-cream flex items-center justify-center p-12 md:p-24 relative overflow-hidden">
            <Compass className="absolute -bottom-20 -right-20 text-white/5 w-96 h-96 pointer-events-none" />
            <div className="relative z-10 max-w-lg">
              <span className="text-accent text-xs font-bold uppercase tracking-widest mb-4 block">
                {immersive?.badge || immersive?.label || "The Surroundings"}
              </span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                {immersive?.title || "Beyond the Cabin"}
              </h2>
              <p className="text-stone-300 text-lg mb-10 leading-relaxed font-light">
                {immersive?.description ||
                  immersive?.body ||
                  "Step outside and immerse yourself in the breathtaking landscapes that surround our properties. Hiking trails, alpine lakes, and hidden waterfalls await just minutes from your doorstep."}
              </p>
              <Link
                to={immersive?.ctaLink || immersive?.linkUrl || "/beyond"}
                className="inline-block px-10 py-4 border border-cream/30 text-cream hover:bg-cream hover:text-primary transition-all duration-300 font-bold uppercase text-xs tracking-[0.2em]"
              >
                {immersive?.ctaText || immersive?.linkText || "Discover the Area"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CURATED EXPERIENCES */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-3 block">
            {experiences?.badge || "Curated Moments"}
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6">
            {experiences?.title || "Curated Experiences"}
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg font-light">
            {experiences?.subtitle ||
              "Whether you seek adrenaline-pumping adventure or serene nature walks, our location offers endless opportunities to explore."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expItems.map((item, idx) => {
            const IconComp = item.icon || Sparkles;
            return (
              <div key={idx} className="relative group overflow-hidden h-[500px] cursor-pointer">
                <img
                  src={resolveImage(item.image)}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-10 opacity-90 group-hover:opacity-100 transition-opacity">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-2 text-secondary mb-3">
                      <IconComp size={18} />
                      <span className="text-xs font-bold uppercase tracking-widest">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-3xl font-serif text-white mb-2">{item.title}</h3>
                    <p className="text-stone-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <Link
            to={experiences?.viewAllLink || "/beyond"}
            className="inline-block px-8 py-3 bg-white border border-primary text-primary font-bold uppercase tracking-widest text-xs hover:bg-primary hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg"
          >
            {experiences?.viewAllText || "View All Activities"}
          </Link>
        </div>
      </section>

      {/* 6. GUEST STORIES (TESTIMONIALS) */}
      <section className="bg-[#fbf8f4] py-28 relative overflow-hidden border-y border-stone-200/60">
        <Quote className="absolute top-10 left-10 text-stone-200/40 w-64 h-64 opacity-50 transform -rotate-12 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-3 block">
              {testimonialsHeader?.badge || "Guest Stories"}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-primary mb-4">
              {testimonialsHeader?.title || "Memories Made at East Pointe"}
            </h2>
            <p className="text-stone-500 text-base md:text-lg font-light leading-relaxed">
              {testimonialsHeader?.subtitle ||
                "Read authentic experiences from travelers, families, and couples who found solace by the lake."}
            </p>
            <div className="w-16 h-1 bg-secondary mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={t._id || idx}
                className={`bg-white p-8 md:p-10 shadow-sm rounded-sm h-full flex flex-col hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 border border-stone-200/60 relative ${
                  idx === 1 ? "md:-translate-y-2 shadow-md ring-1 ring-accent/30" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex text-amber-500 gap-1">
                    {Array.from({ length: t.rating || 5 }).map((_, starIdx) => (
                      <Star key={starIdx} size={16} fill="currentColor" />
                    ))}
                  </div>
                  {t.cabinStayed && (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full border border-stone-200">
                      {t.cabinStayed}
                    </span>
                  )}
                </div>

                <p className="text-stone-600 italic mb-8 flex-grow leading-relaxed font-light text-sm md:text-base">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-3 pt-6 border-t border-stone-100">
                  {t.avatar ? (
                    <img
                      src={resolveImage(t.avatar)}
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover border border-accent/40 shadow-sm"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif font-bold text-sm">
                      {t.name ? t.name.charAt(0) : "G"}
                    </div>
                  )}
                  <div>
                    <h5 className="font-serif font-bold text-primary text-base leading-tight">
                      {t.name}
                    </h5>
                    <p className="text-xs text-stone-400 uppercase tracking-wider mt-0.5">
                      {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. THE LOCATION */}
      <section className="bg-stone-900 text-white py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Left Col */}
            <div className="lg:w-1/2">
              <div className="flex items-center gap-2 text-accent mb-6">
                <Navigation size={20} />
                <span className="text-xs font-bold uppercase tracking-widest">
                  {locationSection?.badge || locationSection?.label || "The Location"}
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif mb-8 leading-tight">
                {locationSection?.title || "Nestled in Nature"}
              </h2>

              <div className="mb-10 p-6 bg-white/5 border border-white/10 rounded-sm">
                <p className="text-xl font-serif text-white tracking-wide">
                  {locationSection?.locationName || "Lake Lafayette"}
                </p>
                <p className="text-lg text-accent mb-4">
                  {locationSection?.locationAddress || "Odessa, Missouri 64076"}
                </p>
                <a
                  href={locationSection?.directionsLink || "https://www.google.com/maps/dir/?api=1&destination=38.9458417,-93.9713331"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white hover:text-accent transition-colors"
                >
                  <Navigation size={16} /> Get Directions
                </a>
              </div>

              <p className="text-stone-400 text-lg leading-relaxed mb-10 font-light">
                {locationSection?.description ||
                  locationSection?.body ||
                  "East Pointe is strategically located in the heart of Missouri's beautiful countryside. A perfect escape that feels worlds away, yet conveniently close to major hubs."}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                {distances.map((dist, idx) => {
                  const IconComp = typeof dist.icon === 'string' ? getIcon(dist.icon) : dist.icon || Car;
                  return (
                    <div key={idx} className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-primary transition-colors duration-300">
                        <IconComp size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-white mb-0.5">{dist.time}</h4>
                        <p className="text-stone-500 text-xs uppercase tracking-wide">
                          {dist.destination}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Col: Map Embed */}
            <div className="lg:w-1/2 w-full h-[600px] rounded-sm overflow-hidden shadow-2xl relative border border-white/10 group">
              <iframe
                src={locationSection?.mapEmbedUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12435.5!2d-93.9713331!3d38.9458417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87c169965ad4a83d%3A0x1b1bb606912fe188!2sLake%20Lafayette!5e0!3m2!1sen!2sus!4v1709900000000!5m2!1sen!2sus"}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: "grayscale(100%) contrast(1.1) brightness(0.8)"
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="East Pointe Location Map"
                className="opacity-70 group-hover:opacity-100 transition-opacity duration-700 w-full h-full"
              />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="relative flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-16 w-16 rounded-full bg-accent opacity-20" />
                  <div className="relative bg-primary border border-accent text-white px-6 py-3 shadow-2xl">
                    <span className="font-serif font-bold text-sm tracking-[0.2em] whitespace-nowrap">
                      EAST POINTE
                    </span>
                  </div>
                  <div className="absolute -bottom-2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. THE EAST POINTE STANDARD */}
      <section className="py-24 container mx-auto px-6 border-b border-stone-100">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif text-primary mb-4">
            {standardSection?.title || homeData?.amenitiesPreview?.title || "The East Pointe Standard"}
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {standardPillars.map((pillar, idx) => {
            const IconComp = typeof pillar.icon === 'string' ? getIcon(pillar.icon) : pillar.icon || Star;
            return (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="p-5 bg-stone-50 rounded-full mb-6 text-stone-400 group-hover:bg-primary group-hover:text-accent transition-all duration-300">
                  <IconComp size={28} strokeWidth={1.5} />
                </div>
                <h4 className="font-bold text-primary mb-2 text-lg">{pillar.title}</h4>
                <p className="text-sm text-stone-500">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8.5 THE EAST POINTE EDITORIAL GUIDE (SEO TOPICAL AUTHORITY) */}
      <SeoEditorialGuide />

      {/* 9. READY TO ESCAPE? CTA */}
      <section
        className="relative py-40 bg-fixed bg-cover bg-center group"
        style={{
          backgroundImage: `url("${resolveImage(
            cta?.backgroundImage,
            "https://cdn.sanity.io/images/jlknt03a/production/4014eb811749eca36e55c9750a8b4a5333cd1f26-1600x1200-avif"
          )}")`
        }}
      >
        <div className="absolute inset-0 bg-black/50 transition-colors duration-700 ease-in-out group-hover:bg-black/25" />
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-7xl font-serif text-white mb-8 drop-shadow-lg">
            {cta?.title || "Ready to Escape?"}
          </h2>
          <p className="text-xl md:text-2xl text-stone-100 mb-12 max-w-2xl mx-auto font-light drop-shadow-md">
            {cta?.subtitle ||
              "Join our family of travelers and experience the difference of a true luxury retreat."}
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Link
              to={cta?.primaryButtonLink || cta?.ctaLink || "/cabins"}
              className="px-12 py-5 bg-accent text-primary font-bold uppercase tracking-[0.2em] hover:bg-white transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              {cta?.primaryButtonText || cta?.ctaText || "Book Your Stay"}
            </Link>
            <Link
              to={cta?.secondaryButtonLink || "/family"}
              className="px-12 py-5 border border-white/50 backdrop-blur-sm text-white font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-primary transition-all duration-300 hover:-translate-y-1"
            >
              {cta?.secondaryButtonText || "Become a Member"}
            </Link>
          </div>
        </div>
      </section>

      {/* 9.5 VISIBLE FAQ ACCORDION (MATCHES JSON-LD FAQPAGE SCHEMA) */}
      <FAQSection />

      {/* 10. CONTACT SECTION */}
      <ContactSection />
    </div>
  );
}
