import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://eastpointekc.com';
const DEFAULT_IMAGE = `${SITE_URL}/Home/LandingImage.avif`;
const SITE_NAME = 'East Pointe';

// Per-page SEO configuration with rich, keyword-targeted content
const PAGE_SEO = {
  '/': {
    title: 'East Pointe | Authentic Lake Cabin Experience Near Kansas City, Missouri – Book Your Lakeside Getaway',
    description: 'East Pointe offers an authentic lake cabin experience at Lake Lafayette near Kansas City, MO. Rustic elegance in Odessa, Missouri — perfect for family vacations, romantic getaways, weddings, reunions & weekend escapes. 8 unique cabins, lake views, fishing, fire pits. Book your cabin today!',
    keywords: 'lake cabin rental Kansas City, authentic lake cabin experience, Lake Lafayette cabin, Odessa MO cabin rental, lakeside getaway Kansas City, East Pointe cabins, family cabin retreat, lake house rental MO, weekend getaway KC, rustic cabin, fishing cabin Missouri, East Pointe KC, cabin with lake view, romantic cabin getaway, Missouri cabin vacation, cabin near Arrowhead Stadium, cabin near Kauffman Stadium, pet friendly cabin Missouri',
    ogType: 'website',
    // FAQ schema for home page — these show as expandable Q&A in Google results
    faq: [
      {
        q: 'Where is East Pointe located and how far is it from Kansas City?',
        a: 'East Pointe is located directly on Lake Lafayette in Odessa, Missouri (64076) — just 35 minutes east of downtown Kansas City via I-70 East, 32 minutes from Arrowhead Stadium, and 40 minutes from MCI Airport.'
      },
      {
        q: 'How many cabins does East Pointe have and what is the maximum group size?',
        a: 'East Pointe offers 8 unique luxury cabins: East Pointe Bayview, Aston Harbor, Aspire, Cedar Pointe, Byrd\'s Nest, Harbor View, TreeHaus, and RocHaus. Capacities range from intimate 2-person escapes to our 4-bedroom Bayview cabin sleeping 10 guests. Multiple cabins can be reserved together for groups of up to 50+ guests.'
      },
      {
        q: 'What amenities are included in each cabin?',
        a: 'All cabins include high-speed WiFi, smart TVs, fully-equipped chef kitchens, central heating and air conditioning, private fire pit with firewood, BBQ grill, luxury bed linens, keyless smart locks for self check-in, parking, and private lake access.'
      },
      {
        q: 'How do I book a stay and what are check-in / check-out times?',
        a: 'You can book by contacting nick@eastpointekc.com or calling (816) 255-8683. Check-in is at 3:00 PM and check-out is at 11:00 AM. Keyless digital door codes allow seamless self check-in at any time.'
      },
      {
        q: 'Can East Pointe host weddings, corporate retreats, or family reunions?',
        a: 'Yes! East Pointe is a premier venue for intimate lakeside weddings (up to 50 guests), family reunions, corporate retreats, and group getaways with lakeside ceremony spaces and communal fire pits.'
      },
      {
        q: 'What outdoor and water activities are available on-site?',
        a: 'Guests enjoy lake swimming, kayaking, private dock fishing, hiking trails, and campfire gatherings. Nearby attractions include Chiefs & Royals games, Powell Gardens, and Kansas City BBQ.'
      },
      {
        q: 'Are pets allowed at East Pointe cabins?',
        a: 'Select cabins in our collection are pet-friendly for well-behaved dogs with prior notice and a nominal pet fee. Contact us in advance at (816) 255-8683 to reserve a pet-friendly unit.'
      },
      {
        q: 'Is East Pointe open year-round for winter getaways?',
        a: 'Yes, East Pointe is open year-round! All cabins are winterized with central heating, cozy rustic interiors, and warm fireplaces, offering a serene winter lake escape near Kansas City.'
      }
    ],
  },
  '/cabins': {
    title: 'Lake Cabins for Rent | East Pointe Collection – Bayview, Aston Harbor, Aspire & More',
    description: 'Browse 8 luxury lake cabins at East Pointe near Kansas City: East Pointe Bayview (sleeps 10), Aston Harbor, Aspire, Cedar Pointe, Byrd\'s Nest, Harbor View, TreeHaus & RocHaus. Reclaimed wood, lake views, premium amenities. Book now!',
    keywords: 'East Pointe Bayview cabin, Aston Harbor cabin rental, Aspire cabin Missouri, Cedar Pointe cabin, Byrds Nest lake cabin, Harbor View cabin, TreeHaus cabin, RocHaus cabin, luxury lake cabin rental Kansas City, Lake Lafayette cabins, rustic cabin rental Missouri, cabin with lake view, large group cabin KC, couples cabin retreat',
    ogType: 'website',
    faq: [
      {
        q: 'How many guests can East Pointe cabins accommodate?',
        a: 'Our cabins range from cozy couples retreats to spacious family cabins. East Pointe Bayview sleeps up to 10 guests with 4 bedrooms and 2 bathrooms. Other cabins accommodate 2–8 guests depending on the unit.'
      },
      {
        q: 'What makes East Pointe cabins unique?',
        a: 'Each cabin is intentionally built using reclaimed and recycled wood and materials. This rustic style is by design — we believe there is beauty in imperfection. Every cabin offers lake views, premium amenities, and a unique architectural character.'
      },
      {
        q: 'Do cabins have kitchens?',
        a: 'Yes, all East Pointe cabins feature fully-stocked kitchens or kitchenettes where guests can prepare their own gourmet meals. Coffee makers and pour-over options are provided for your morning ritual.'
      }
    ],
  },
  '/comfort': {
    title: 'Cabin Amenities & Guest Perks | East Pointe – WiFi, Kitchen, Fire Pit, Lake Access',
    description: 'Discover 13+ premium amenities at East Pointe lake cabins: high-speed WiFi, chef\'s kitchens, smart TVs, private fire pits, BBQ grills, lake access, fishing equipment, self check-in with smart locks, luxury bed linens, coffee bar & more.',
    keywords: 'cabin amenities Missouri, luxury cabin features, WiFi cabin, fire pit cabin rental, kitchen cabin, smart lock cabin, lake access cabin, BBQ grill cabin, fishing equipment cabin, smart TV cabin, coffee bar cabin, self check-in cabin, cabin with heating cooling, bed linens cabin',
    ogType: 'website',
  },
  '/amenities': {
    title: 'Cabin Amenities & Guest Perks | East Pointe – WiFi, Kitchen, Fire Pit, Lake Access',
    description: 'Discover 13+ premium amenities at East Pointe lake cabins: high-speed WiFi, chef\'s kitchens, smart TVs, private fire pits, BBQ grills, lake access, fishing equipment, self check-in with smart locks, luxury bed linens, coffee bar & more.',
    keywords: 'cabin amenities Missouri, luxury cabin features, WiFi cabin, fire pit cabin rental',
    canonical: '/comfort',
    ogType: 'website',
  },
  '/gather': {
    title: 'Events & Gatherings | East Pointe – Lakeside Weddings, Family Reunions, Corporate Retreats',
    description: 'Host your dream event at East Pointe! Intimate lakeside weddings (up to 50 guests), family reunions with multiple cabin bookings, corporate retreats with meeting spaces, and group getaways on Lake Lafayette near Kansas City, MO.',
    keywords: 'lakeside wedding venue Missouri, cabin wedding Kansas City, family reunion cabin rental, corporate retreat lake cabin, group cabin rental KC, event venue Lake Lafayette, intimate wedding Odessa MO, team building cabin, bridal cabin package, reunion cabin Missouri, large group accommodation KC',
    ogType: 'website',
    faq: [
      {
        q: 'How many guests can attend a wedding at East Pointe?',
        a: 'East Pointe accommodates intimate weddings of up to 50 guests. We offer lakeside ceremony spaces, bridal cabin packages, and photography-ready natural settings.'
      },
      {
        q: 'Can we book multiple cabins for a family reunion?',
        a: 'Absolutely! You can book multiple cabins to keep the family close while giving everyone their own private space. We have communal fire pits, large group dining areas, and safe kids play areas.'
      }
    ],
  },
  '/community': {
    title: 'Events & Gatherings | East Pointe – Lakeside Weddings, Family Reunions, Corporate Retreats',
    description: 'Host your dream event at East Pointe! Intimate lakeside weddings, family reunions, corporate retreats near Kansas City.',
    keywords: 'lakeside wedding venue Missouri, cabin wedding Kansas City, family reunion cabin rental',
    canonical: '/gather',
    ogType: 'website',
  },
  '/beyond': {
    title: 'Things to Do Near Kansas City | East Pointe – Chiefs, BBQ, Powell Gardens & Lake Activities',
    description: 'Explore KC attractions near East Pointe: Chiefs games at Arrowhead Stadium, Royals at Kauffman, world-famous KC BBQ, Union Station & museums, Power & Light District nightlife, Powell Gardens, lake swimming, kayaking, fishing & hiking trails.',
    keywords: 'things to do near Kansas City, attractions near Odessa Missouri, Chiefs Arrowhead Stadium cabin, Kansas City BBQ near cabin, Powell Gardens lodging, Union Station Kansas City, lake activities Missouri, kayaking Lake Lafayette, fishing cabin Missouri, hiking trails near KC, Power Light District, Royals Kauffman Stadium, Kansas City nightlife, day trips from KC',
    ogType: 'website',
    faq: [
      {
        q: 'How far is East Pointe from Arrowhead Stadium?',
        a: 'East Pointe is approximately 32 minutes from the Truman Sports Complex, home to both Arrowhead Stadium (Chiefs) and Kauffman Stadium (Royals). It\'s the perfect home base for game day!'
      },
      {
        q: 'What is there to do near East Pointe?',
        a: 'Nearby attractions include Downtown Kansas City (35 min), Chiefs & Royals games (32 min), Powell Gardens (15 min), MCI Airport (40 min), plus lake swimming, kayaking, fishing, and hiking directly on the property.'
      }
    ],
  },
  '/explore': {
    title: 'Things to Do Near Kansas City | East Pointe – Chiefs, BBQ, Powell Gardens & Lake Activities',
    description: 'Explore KC attractions near East Pointe cabins. Chiefs games, KC BBQ, Powell Gardens & lake activities.',
    keywords: 'things to do near Kansas City, attractions Odessa Missouri',
    canonical: '/beyond',
    ogType: 'website',
  },
  '/family': {
    title: 'East Pointe Membership | Priority Booking, 10% Off & Exclusive Benefits',
    description: 'Join the East Pointe family! Members enjoy priority booking 6 months in advance, 10% off all stays year-round, complimentary late check-out, and exclusive invitations to community events. Contact us to learn more.',
    keywords: 'East Pointe membership, cabin membership program, priority cabin booking, cabin rental discount, exclusive cabin access, VIP cabin membership, lake cabin membership, repeat guest program, cabin loyalty program, East Pointe family',
    ogType: 'website',
    faq: [
      {
        q: 'What are the benefits of East Pointe membership?',
        a: 'Members enjoy priority booking access 6 months in advance, 10% off all stays year-round, complimentary late check-out, and exclusive invitations to community events.'
      },
      {
        q: 'How do I become an East Pointe member?',
        a: 'Simply contact our team via email at nick@eastpointekc.com or call (816) 255-8683 to express your interest. We\'ll schedule a brief call to discuss your preferences, and then welcome you with your digital membership card and booking codes.'
      }
    ],
  },
  '/membership': {
    title: 'East Pointe Membership | Priority Booking, 10% Off & Exclusive Benefits',
    description: 'Join the East Pointe family! Priority booking, 10% off all stays, and exclusive events.',
    keywords: 'East Pointe membership, cabin membership program, priority cabin booking',
    canonical: '/family',
    ogType: 'website',
  },
  '/contact': {
    title: 'Contact East Pointe | Book Your Lake Cabin – Call (816) 255-8683',
    description: 'Contact East Pointe to book your authentic lake cabin experience near Kansas City! Call (816) 255-8683, email nick@eastpointekc.com, or fill out our form. Located at Lake Lafayette, Odessa, MO 64076. Open year-round!',
    keywords: 'contact East Pointe, book cabin Kansas City, East Pointe phone number, cabin reservation Missouri, East Pointe email, East Pointe address, lake cabin booking, cabin inquiry KC, East Pointe reservations',
    ogType: 'website',
  },
};

/**
 * SEOHead: Dynamically updates page <title>, meta description, Open Graph tags,
 * Twitter Card tags, canonical URL, keywords, and injects per-page JSON-LD
 * structured data (FAQ, Review schemas) based on the current route.
 *
 * This is CRITICAL for SPA SEO because:
 * 1. Googlebot renders JS but needs unique per-page meta for ranking
 * 2. Canonical URLs prevent duplicate content penalties
 * 3. FAQ schema creates expandable Q&A rich results in Google search
 * 4. Review schema shows star ratings in search results
 */
export default function SEOHead() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    const seo = PAGE_SEO[path] || PAGE_SEO['/'];

    // 1. Update document title
    document.title = seo.title;

    // 2. Helper to update or create meta tags
    const setMeta = (attr, attrValue, content) => {
      let el = document.querySelector(`meta[${attr}="${attrValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // 3. Primary meta
    setMeta('name', 'description', seo.description);
    if (seo.keywords) {
      setMeta('name', 'keywords', seo.keywords);
    }

    // 4. Open Graph
    const pageUrl = `${SITE_URL}${seo.canonical || path}`;
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', pageUrl);
    setMeta('property', 'og:image', seo.image || DEFAULT_IMAGE);
    setMeta('property', 'og:type', seo.ogType || 'website');
    setMeta('property', 'og:site_name', SITE_NAME);

    // 5. Twitter Card
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    setMeta('name', 'twitter:image', seo.image || DEFAULT_IMAGE);
    setMeta('name', 'twitter:card', 'summary_large_image');

    // 6. Canonical URL (prevent duplicate page issues for /comfort vs /amenities etc.)
    let canonical = document.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_URL}${seo.canonical || path}`);

    // 7. Inject per-page JSON-LD structured data
    // Remove previous dynamic schemas
    document.querySelectorAll('script[data-seo-dynamic]').forEach(el => el.remove());

    // FAQ Schema (appears as expandable Q&A in Google search results — HUGE for CTR)
    if (seo.faq && seo.faq.length > 0) {
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': seo.faq.map(item => ({
          '@type': 'Question',
          'name': item.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': item.a,
          },
        })),
      };
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-dynamic', 'faq');
      script.textContent = JSON.stringify(faqSchema);
      document.head.appendChild(script);
    }

    // Per-page BreadcrumbList (shows breadcrumb trail in search results)
    if (path !== '/') {
      const pageNames = {
        '/cabins': 'Cabins',
        '/comfort': 'Amenities',
        '/amenities': 'Amenities',
        '/gather': 'Community & Events',
        '/community': 'Community & Events',
        '/beyond': 'Explore',
        '/explore': 'Explore',
        '/family': 'Membership',
        '/membership': 'Membership',
        '/contact': 'Contact',
      };
      const breadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE_URL + '/' },
          { '@type': 'ListItem', 'position': 2, 'name': pageNames[path] || 'Page', 'item': pageUrl },
        ],
      };
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-dynamic', 'breadcrumb');
      script.textContent = JSON.stringify(breadcrumb);
      document.head.appendChild(script);
    }

    // Cabins Accommodation Schema (shows rich catalog when visiting /cabins)
    if (path === '/cabins') {
      const cabinsSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'East Pointe Luxury Cabins Collection',
        'description': 'Handcrafted luxury cabins for rent at Lake Lafayette near Kansas City, Missouri',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'East Pointe Bayview (Sleeps 10, 4 BR)' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Aston Harbor (Sleeps 6, Waterfront)' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Aspire (Sleeps 4, Panoramic Views)' },
          { '@type': 'ListItem', 'position': 4, 'name': 'Cedar Pointe (Sleeps 4, Couples Retreat)' },
          { '@type': 'ListItem', 'position': 5, 'name': 'Byrd\'s Nest (Sleeps 4, Treetop Loft)' },
          { '@type': 'ListItem', 'position': 6, 'name': 'Harbor View (Sleeps 6, Private Dock)' },
          { '@type': 'ListItem', 'position': 7, 'name': 'TreeHaus (Sleeps 4, Forest Canopy)' },
          { '@type': 'ListItem', 'position': 8, 'name': 'RocHaus (Sleeps 6, Stone & Timber)' }
        ]
      };
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-dynamic', 'cabins-list');
      script.textContent = JSON.stringify(cabinsSchema);
      document.head.appendChild(script);
    }

  }, [location.pathname]);

  return null;
}
