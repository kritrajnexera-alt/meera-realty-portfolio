// ─────────────────────────────────────────────────────────────
//  PROPERTY LISTINGS — replace with real listings.
//  Each `images[0]` is used as the card thumbnail.
// ─────────────────────────────────────────────────────────────

const u = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const listings = [
  {
    slug: "the-banyan-house-sadashivanagar",
    title: "The Banyan House",
    address: "12 Sankey Road, Sadashivanagar",
    city: "Bengaluru",
    price: "₹7.4 Cr",
    type: "Villa",
    beds: 4,
    baths: 5,
    area: "4,200 sqft",
    status: "For Sale",
    featured: true,
    tagline: "A century-old banyan, and a home built to honour it.",
    description:
      "A rare independent villa on one of Bengaluru's most coveted roads, wrapped around a mature banyan tree that anchors the entire courtyard. Double-height living, a chef's kitchen and a first-floor library that catches the north light all afternoon.",
    highlights: [
      "Corner plot with mature landscaping",
      "Solar + full power backup",
      "Home automation throughout",
      "Two covered car parks + guest parking",
    ],
    images: [
      u("photo-1600585154340-be6161a56a0c"),
      u("photo-1600566753086-00f18fb6b3ea"),
      u("photo-1600607687939-ce8a6c25118c"),
      u("photo-1600210492486-724fe5c67fb0"),
    ],
  },
  {
    slug: "skyline-duplex-indiranagar",
    title: "Skyline Duplex",
    address: "100 Ft Road, Indiranagar",
    city: "Bengaluru",
    price: "₹6.1 Cr",
    type: "Penthouse",
    beds: 4,
    baths: 4,
    area: "3,600 sqft",
    status: "For Sale",
    featured: true,
    tagline: "The only apartment in the tower with an uninterrupted sunset.",
    description:
      "A duplex penthouse with a wraparound terrace and rare western exposure — no building blocks the view. Private lift lobby, imported fittings and a terrace built for long evenings.",
    highlights: [
      "Private lift lobby",
      "600 sqft wraparound terrace",
      "West-facing, unobstructed skyline",
      "Concierge & clubhouse access",
    ],
    images: [
      u("photo-1600607687939-ce8a6c25118c"),
      u("photo-1600047509807-ba8f99d2cdde"),
      u("photo-1600566753190-17f0baa2a6c3"),
      u("photo-1512917774080-9991f1c4c750"),
    ],
  },
  {
    slug: "courtyard-residence-whitefield",
    title: "Courtyard Residence",
    address: "Palm Meadows, Whitefield",
    city: "Bengaluru",
    price: "₹3.2 Cr",
    type: "Villa",
    beds: 4,
    baths: 4,
    area: "2,900 sqft",
    status: "For Sale",
    featured: true,
    tagline: "A quiet gated street where kids still cycle after school.",
    description:
      "A warm family villa in a mature gated community, built around a private central courtyard. Walkable to international schools and framed by the kind of neighbourhood you can't find on a portal.",
    highlights: [
      "Private central courtyard",
      "Gated community with 24x7 security",
      "Walk to international schools",
      "Landscaped garden + open kitchen",
    ],
    images: [
      u("photo-1613490493576-7fde63acd811"),
      u("photo-1600585154526-990dced4db0d"),
      u("photo-1600566753086-00f18fb6b3ea"),
      u("photo-1600607687920-4e2a09cf159d"),
    ],
  },
  {
    slug: "garden-apartment-koramangala",
    title: "Garden Apartment",
    address: "5th Block, Koramangala",
    city: "Bengaluru",
    price: "₹2.8 Cr",
    type: "Apartment",
    beds: 3,
    baths: 3,
    area: "1,850 sqft",
    status: "For Sale",
    featured: true,
    tagline: "A private lawn in the middle of the city — almost unheard of.",
    description:
      "A ground-floor apartment with its own fenced lawn in the heart of Koramangala. Ideal for a young family or anyone who refuses to give up green space for a central address.",
    highlights: [
      "Private ground-floor lawn",
      "Central Koramangala location",
      "Pet-friendly community",
      "Covered parking + power backup",
    ],
    images: [
      u("photo-1502672260266-1c1ef2d93688"),
      u("photo-1493809842364-78817add7ffb"),
      u("photo-1484154218962-a197022b5858"),
      u("photo-1522708323590-d24dbb6b0267"),
    ],
  },
  {
    slug: "the-reading-room-flat-jayanagar",
    title: "The Reading Room Flat",
    address: "4th Block, Jayanagar",
    city: "Bengaluru",
    price: "₹1.7 Cr",
    type: "Apartment",
    beds: 2,
    baths: 2,
    area: "1,240 sqft",
    status: "For Sale",
    featured: true,
    tagline: "North light all afternoon — the second bedroom wants to be a study.",
    description:
      "A calm, light-filled 2 BHK in leafy old Jayanagar. A perfect first home or a downsizer's dream, in one of Bengaluru's most walkable, tree-lined neighbourhoods.",
    highlights: [
      "North-facing, all-day natural light",
      "Leafy, walkable neighbourhood",
      "Well-maintained boutique building",
      "Ready to move in",
    ],
    images: [
      u("photo-1493809842364-78817add7ffb"),
      u("photo-1502672260266-1c1ef2d93688"),
      u("photo-1484154218962-a197022b5858"),
      u("photo-1522708323590-d24dbb6b0267"),
    ],
  },
  {
    slug: "vineyard-plot-devanahalli",
    title: "Vineyard Plot",
    address: "Airport Corridor, Devanahalli",
    city: "Bengaluru",
    price: "₹2.1 Cr",
    type: "Plot",
    beds: null,
    baths: null,
    area: "6,000 sqft",
    status: "For Sale",
    featured: false,
    tagline: "Buy for the long game — I'd hold this eight years, not flip it.",
    description:
      "A generous residential plot on the fast-appreciating Devanahalli belt near the airport. HMDA-approved, gated layout, ready for you to build the villa you've been sketching.",
    highlights: [
      "Airport-corridor appreciation",
      "Approved gated layout",
      "Clear title & documentation",
      "Ready for construction",
    ],
    images: [
      u("photo-1500382017468-9049fed747ef"),
      u("photo-1416879595882-3373a0480b5b"),
      u("photo-1441974231531-c6227db76b6e"),
      u("photo-1501594907352-04cda38ebc29"),
    ],
  },
];

export const getListing = (slug) => listings.find((l) => l.slug === slug);
