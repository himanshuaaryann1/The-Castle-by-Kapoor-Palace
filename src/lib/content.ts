// Central content + media configuration for Kapoor Palace demo website.
// Replace image URLs / copy with client-supplied assets when available.

export const BRAND = {
  name: "Kapoor Palace",
  tagline: "Two Grand Wedding Destinations. One Exceptional Celebration Experience.",
  city: "Ambala, Haryana",
  phoneDisplay: "07056576060",
  phoneRaw: "917056576060", // whatsapp/tel ready
  instagramHandle: "@thecastlebykapoorpalace",
  instagramUrl: "https://www.instagram.com/thecastlebykapoorpalace",
};

export const VENUES = {
  castle: {
    key: "castle",
    name: "The Castle by Kapoor Palace",
    short: "The Castle",
    path: "/the-castle",
    tagline: "A Grand Setting for Extraordinary Celebrations.",
    blurb:
      "One of Ambala's grandest wedding destinations, designed for celebrations that deserve to be remembered.",
    highlight: "Ambala's largest palace, with one of the largest parking facilities in Ambala.",
    address: "Ambala - Hisar Rd, Rupu Majra, Ambala, Haryana 134008",
    mapsEmbed:
      "https://www.google.com/maps?q=Ambala+-+Hisar+Rd,+Rupu+Majra,+Ambala,+Haryana+134008&output=embed",
    mapsDirections:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Ambala - Hisar Rd, Rupu Majra, Ambala, Haryana 134008"),
  },
  goldenBliss: {
    key: "goldenBliss",
    name: "Golden Bliss by Kapoor Palace",
    short: "Golden Bliss",
    path: "/golden-bliss",
    tagline: "An Elegant Setting for Celebrations That Matter.",
    blurb:
      "A refined second address for Kapoor Palace weddings — elegant, warm and built for memorable celebrations, just a few kilometres from The Castle.",
    highlight: "A premium Kapoor Palace destination for weddings, receptions and family celebrations.",
    address: "Ambala, Haryana (near The Castle by Kapoor Palace)",
    mapsEmbed:
      "https://www.google.com/maps?q=Golden+Bliss+by+Kapoor+Palace,+Ambala,+Haryana&output=embed",
    mapsDirections:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Golden Bliss by Kapoor Palace, Ambala, Haryana"),
  },
};

// ---------------- IMAGE LIBRARY ----------------
// All images are premium stock placeholders for demo purposes only.
const img = (id: string, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}`;

export const IMAGES = {
  heroVideo: "/13507823_3840_2160_24fps.mp4",
  heroPoster: img("38380943", 1920),

  castleCard: "/castle-chatgpt-hero.png",
  castleHero: img("15128967", 1920),
  castleExterior: img("31456537", 1600),
  castleInterior1: img("34840172", 1600),
  castleInterior2: img("35723946", 1600),
  castleInterior3: img("28247517", 1600),
  castleInterior4: img("28247500", 1600),
  castleRoyalCourt: img("29457235", 1600),

  goldenHero: img("27466748", 1920),
  goldenExterior: img("33488806", 1600),
  goldenInterior1: img("30811344", 1600),
  goldenInterior2: img("14935206", 1600),
  goldenInterior3: img("36913959", 1600),

  mandap1: img("14395559", 1600),
  mandap2: img("12432503", 1600),
  mandap3: img("13156145", 1600),
  ceremony1: img("32325269", 1600),
  ceremony2: img("30184678", 1600),
  ceremony3: img("31307957", 1600),
  ceremony4: img("32679917", 1600),
  ceremony5: img("30482895", 1600),

  couple1: img("35069916", 1200),
  couple2: img("30840225", 1200),
  couple3: img("38781130", 1200),
  couple4: img("28411910", 1200),
  couple5: img("30215067", 1200),
  couple6: img("29357484", 1200),
  couple7: img("37797085", 1200),
  couple8: img("29153204", 1200),

  food1: img("35985960", 1600),
  food2: img("37976941", 1600),
  food3: img("34279947", 1600),
  food4: img("32689476", 1600),
  food5: img("29086309", 1600),
  food6: img("17294719", 1600),
  food7: img("29486068", 1600),
  food8: img("36766850", 1920),

  dining1: img("16935994", 1600),
  dining2: img("17001765", 1600),
  dining3: img("17001782", 1600),
  dining4: img("16935899", 1600),
  dining5: img("16120247", 1600),
  dining6: img("16935894", 1600),
  dining7: img("17294773", 1600),
  dining8: img("13834526", 1600),

  parkingMain: img("36551115", 1920),
  parking2: img("16896042", 1200),
  parking3: img("12387910", 1200),
  parking4: img("17051849", 1200),

  celebration1: img("10360901", 1600),
  celebration2: img("6032061", 1200),
  celebration3: img("15536205", 1600),
  celebration4: img("34926940", 1600),
  celebration5: img("16229159", 1600),
  celebration6: img("29486082", 1600),
};

export const NAV_LINKS = [
  { label: "Home", href: "/#top" },
  { label: "Our Venues", href: "/#venues" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Weddings", href: "/#weddings" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Catering", href: "/#catering" },
  { label: "Location", href: "/#location" },
  { label: "Contact", href: "/#enquiry" },
];

export const GALLERY_ITEMS: { src: string; category: string; alt: string }[] = [
  { src: IMAGES.castleInterior1, category: "The Castle", alt: "Grand palace interior with chandeliers at The Castle by Kapoor Palace" },
  { src: IMAGES.castleInterior2, category: "The Castle", alt: "Ornate hall interior at The Castle by Kapoor Palace" },
  { src: IMAGES.castleInterior3, category: "The Castle", alt: "Gold detailed banquet hall at The Castle" },
  { src: IMAGES.castleRoyalCourt, category: "The Castle", alt: "Royal court styled hall at The Castle by Kapoor Palace" },
  { src: IMAGES.castleExterior, category: "The Castle", alt: "The Castle by Kapoor Palace illuminated exterior" },
  { src: IMAGES.castleInterior4, category: "The Castle", alt: "Elegant gold and blue interior detailing" },

  { src: IMAGES.goldenInterior1, category: "Golden Bliss", alt: "Golden Bliss by Kapoor Palace ornate interior" },
  { src: IMAGES.goldenExterior, category: "Golden Bliss", alt: "Golden Bliss by Kapoor Palace exterior at night" },
  { src: IMAGES.goldenInterior2, category: "Golden Bliss", alt: "Golden Bliss decorative palace lighting" },
  { src: IMAGES.goldenInterior3, category: "Golden Bliss", alt: "Golden Bliss illuminated venue architecture" },

  { src: IMAGES.ceremony2, category: "Weddings", alt: "Traditional Indian wedding ceremony with bride and groom" },
  { src: IMAGES.ceremony1, category: "Weddings", alt: "Colourful Indian wedding celebration indoors" },
  { src: IMAGES.couple1, category: "Weddings", alt: "Indian wedding couple embracing" },
  { src: IMAGES.couple3, category: "Weddings", alt: "Traditional Indian wedding couple portrait" },
  { src: IMAGES.couple4, category: "Weddings", alt: "South Asian wedding couple in traditional attire" },
  { src: IMAGES.couple7, category: "Weddings", alt: "Portrait of couple in traditional Indian wedding attire" },

  { src: IMAGES.dining8, category: "Interiors", alt: "Ballroom with chandeliers and dining arrangement" },
  { src: IMAGES.dining6, category: "Interiors", alt: "Elegant banquet interior" },
  { src: IMAGES.dining7, category: "Interiors", alt: "Elegant dining area with warm lighting" },
  { src: IMAGES.dining5, category: "Interiors", alt: "Banquet setup with round tables and floral arrangements" },

  { src: IMAGES.food8, category: "Food & Catering", alt: "Luxurious wedding banquet catering setup with floral arrangements" },
  { src: IMAGES.food2, category: "Food & Catering", alt: "Elegant wedding reception food display" },
  { src: IMAGES.food4, category: "Food & Catering", alt: "Buffet style catering presentation" },
  { src: IMAGES.food7, category: "Food & Catering", alt: "Gourmet buffet spread for wedding guests" },
  { src: IMAGES.food1, category: "Food & Catering", alt: "Indian appetisers catering presentation" },

  { src: IMAGES.mandap1, category: "Décor", alt: "Golden columns and floral wedding stage decoration" },
  { src: IMAGES.mandap2, category: "Décor", alt: "Wedding stage seating with floral decor" },
  { src: IMAGES.mandap3, category: "Décor", alt: "Floral wedding arch decoration" },
  { src: IMAGES.ceremony3, category: "Décor", alt: "Elegant haldi ceremony decor setup" },

  { src: IMAGES.celebration1, category: "Celebrations", alt: "Wedding guests celebrating under string lights" },
  { src: IMAGES.celebration3, category: "Celebrations", alt: "Newlyweds sharing their first dance" },
  { src: IMAGES.celebration4, category: "Celebrations", alt: "Festive wedding celebration atmosphere" },
  { src: IMAGES.celebration5, category: "Celebrations", alt: "Newlyweds walking through sparklers" },
];

export const GALLERY_CATEGORIES = [
  "All",
  "The Castle",
  "Golden Bliss",
  "Weddings",
  "Interiors",
  "Food & Catering",
  "Décor",
  "Celebrations",
];
