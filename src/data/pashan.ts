export type Collection = {
  slug: string;
  stone: string;
  productName: string;
  collectionName: string;
  price: string;
  seeking: string[];
  shortDescription: string;
  stoneStory: string;
  craftsmanship: string;
  authenticity: string;
  shipping: string;
  care: string;
  ritual: string;
  palette: {
    metal: string;
    bead: string;
    stone: string;
    surface: string;
  };
};

export const collections: Collection[] = [
  {
    slug: "natural-pyrite-bracelet",
    stone: "Natural Pyrite Bracelet",
    productName: "Natural Pyrite Bracelet",
    collectionName: "The Prosperity Collection",
    price: "INR 12,800",
    seeking: ["Prosperity", "Opportunity", "Ambition"],
    shortDescription:
      "A warm metallic composition shaped for those drawn to progress, clarity, and a disciplined sense of possibility.",
    stoneStory:
      "Pyrite has long been valued for its luster and mineral strength. Within PASHAN, it is presented as a symbol for ambition pursued with discernment and intention.",
    craftsmanship:
      "Each bracelet is composed by hand, balanced bead by bead, and finished with an understated luxury cord engineered for everyday wear.",
    authenticity:
      "Includes a PASHAN authenticity card, stone note, and signature presentation box lined in deep charcoal suede.",
    shipping:
      "Concierge dispatch within 48 hours, complimentary insured delivery across India, and careful international shipping on request.",
    care:
      "Store in the PASHAN box when not in use. Avoid prolonged moisture, fragrance contact, and impact against hard surfaces.",
    ritual:
      "Often chosen for desks, negotiations, and moments that call for measured confidence around material goals.",
    palette: {
      metal: "#c9a15d",
      bead: "#8f692e",
      stone: "#6b532a",
      surface: "#2a241c",
    },
  },
  {
    slug: "natural-tiger-eye-bracelet",
    stone: "Natural Tiger Eye Bracelet",
    productName: "Natural Tiger Eye Bracelet",
    collectionName: "The Leadership Collection",
    price: "INR 11,600",
    seeking: ["Confidence", "Courage", "Leadership"],
    shortDescription:
      "A bold amber-brown composition inspired by composure under pressure and strength expressed with elegance.",
    stoneStory:
      "Tiger Eye has historically been connected to focus, poise, and protective adornment. Here it becomes a wearable marker of presence and conviction.",
    craftsmanship:
      "Polished to a high commercial-jewelry finish, the bracelet is arranged to reveal light, depth, and tonal movement across each bead.",
    authenticity:
      "Presented with authenticity documentation, signature packaging, and a brief card describing the collection's symbolic language.",
    shipping:
      "Delivered in a rigid protective case inside the PASHAN outer carton with insured transit and order updates from dispatch to arrival.",
    care:
      "Clean only with a soft dry cloth and keep away from abrasive materials to preserve the surface finish.",
    ritual:
      "Often selected for presentations, travel days, and chapters that call for greater visibility, courage, and calm authority.",
    palette: {
      metal: "#d7b06a",
      bead: "#8b5a24",
      stone: "#c38a3c",
      surface: "#2b2116",
    },
  },
  {
    slug: "natural-hematite-bracelet",
    stone: "Natural Hematite Bracelet",
    productName: "Natural Hematite Bracelet",
    collectionName: "The Focus Collection",
    price: "INR 10,400",
    seeking: ["Focus", "Discipline", "Grounding"],
    shortDescription:
      "A precise monochrome bracelet created for quieter intensity, disciplined routines, and thoughtful restraint.",
    stoneStory:
      "Hematite is long valued for its weight, metallic sheen, and grounded visual presence. PASHAN frames it as a symbol of concentration and structure.",
    craftsmanship:
      "Selected for density and polish, the beads sit in a measured rhythm designed to feel substantial without becoming heavy.",
    authenticity:
      "Arrives with a hand-finished authenticity card and care note placed inside the presentation drawer.",
    shipping:
      "Packed securely for transit with protective inserts, tracked dispatch, and premium support throughout delivery.",
    care:
      "Keep separate from harder jewelry pieces to avoid surface marks and wipe gently after daily wear.",
    ritual:
      "Chosen for work rituals, study sessions, and the return to essential priorities.",
    palette: {
      metal: "#bca57e",
      bead: "#707070",
      stone: "#3c3c3c",
      surface: "#202020",
    },
  },
  {
    slug: "natural-green-quartz-bracelet",
    stone: "Natural Green Quartz Bracelet",
    productName: "Natural Green Quartz Bracelet",
    collectionName: "The Growth Collection",
    price: "INR 11,200",
    seeking: ["Growth", "Expansion", "New Beginnings"],
    shortDescription:
      "A deep green bracelet with a composed clarity inspired by renewal, possibility, and forward movement.",
    stoneStory:
      "Green quartz has long been admired for its fresh visual character and its connection to renewal in decorative traditions across time.",
    craftsmanship:
      "The tonal balance is curated carefully so the bracelet feels refined and architectural rather than ornamental.",
    authenticity:
      "Includes a signed authenticity insert, protective pouch, and signature charcoal presentation box.",
    shipping:
      "Premium dispatch service with insurance, careful packaging, and delivery communication from the PASHAN concierge team.",
    care:
      "Preserve the finish by storing away from direct sunlight for extended periods and avoiding harsh cleaning products.",
    ritual:
      "Often worn at the start of new ventures, travel seasons, and moments that invite expansion with steadiness.",
    palette: {
      metal: "#c3a062",
      bead: "#29553d",
      stone: "#4f7b58",
      surface: "#16231c",
    },
  },
  {
    slug: "natural-amethyst-bracelet",
    stone: "Natural Amethyst Bracelet",
    productName: "Natural Amethyst Bracelet",
    collectionName: "The Balance Collection",
    price: "INR 11,900",
    seeking: ["Balance", "Reflection", "Calm"],
    shortDescription:
      "A rich violet composition shaped for stillness, perspective, and elegant inward attention.",
    stoneStory:
      "Amethyst has historically been associated with reflection and composed living. PASHAN interprets it as an object for pauses, not promises.",
    craftsmanship:
      "Every bead is selected for clarity and depth so the bracelet reads luxurious in low light as well as direct light.",
    authenticity:
      "Delivered with authenticity details, symbolic collection notes, and a signature drawer box finished with gold foil accents.",
    shipping:
      "Handled through insured premium shipping with careful wrapping designed to protect both form and finish.",
    care:
      "Avoid heat exposure and repeated contact with water. Use a soft cloth to maintain the bracelet's refined appearance.",
    ritual:
      "Often chosen for evenings, reflective travel, and moments of recalibration between demanding chapters.",
    palette: {
      metal: "#c9a15d",
      bead: "#5a3979",
      stone: "#7a5ca0",
      surface: "#22182a",
    },
  },
  {
    slug: "natural-lava-bracelet",
    stone: "Natural Lava Bracelet",
    productName: "Natural Lava Bracelet",
    collectionName: "The Resilience Collection",
    price: "INR 10,900",
    seeking: ["Strength", "Resilience", "Stability"],
    shortDescription:
      "A dark textural bracelet inspired by endurance, restraint, and the beauty of quiet force.",
    stoneStory:
      "Lava stone is long valued for its rugged character and porous texture. In the PASHAN language, it symbolizes steadiness through change.",
    craftsmanship:
      "Matte beads are paired with subtle polished contrasts so the final composition feels deliberate and elevated.",
    authenticity:
      "Comes with signature packaging, authenticity card, and an insert outlining the collection's design perspective.",
    shipping:
      "Prepared for dispatch in secure luxury packaging and shipped with insurance and concierge tracking support.",
    care:
      "Protect from oils and heavy moisture to preserve the textural surface and wipe only with a dry soft cloth.",
    ritual:
      "A natural choice for travel, transitions, and demanding routines that ask for stability without spectacle.",
    palette: {
      metal: "#b89358",
      bead: "#2d2d2d",
      stone: "#111111",
      surface: "#171717",
    },
  },
  {
    slug: "natural-gemstone-bracelet",
    stone: "Natural Gemstone Bracelet",
    productName: "Natural Gemstone Bracelet",
    collectionName: "The Signature Collection",
    price: "INR 13,400",
    seeking: ["Balance", "Growth", "Strength"],
    shortDescription:
      "A composed blend of natural stones for those drawn to nuance, versatility, and a house signature with layered character.",
    stoneStory:
      "The signature bracelet brings together a considered mix of natural stones, each long valued across cultures for beauty, symbolism, and adornment.",
    craftsmanship:
      "Arranged in a slow tonal cadence, the bracelet reflects the PASHAN approach to harmony, proportion, and quiet distinction.",
    authenticity:
      "Presented with a numbered house card, authenticity insert, and full PASHAN signature packaging.",
    shipping:
      "Concierge shipping, insured transit, and premium order handling from atelier preparation through delivery.",
    care:
      "Store flat inside the signature case and keep away from friction against metal accessories or rough surfaces.",
    ritual:
      "Designed for collectors who want a versatile bracelet to accompany daily dressing, travel, and ceremonial gifting alike.",
    palette: {
      metal: "#d0a561",
      bead: "#8b5a24",
      stone: "#4d6d56",
      surface: "#241c18",
    },
  },
];

export const stones = [
  {
    name: "Tiger Eye",
    line: "Historically connected to courage, composure, and watchful presence.",
    body: "Its moving bands of amber and brown have long made it a favored material for objects that feel grounded, protective, and unmistakably strong.",
    slug: "natural-tiger-eye-bracelet",
  },
  {
    name: "Pyrite",
    line: "Traditionally associated with prosperity, ambition, and material clarity.",
    body: "Its metallic brilliance has made it a stone of visual confidence, often admired for the way it holds light with a disciplined, architectural beauty.",
    slug: "natural-pyrite-bracelet",
  },
  {
    name: "Hematite",
    line: "Long valued for grounding, order, and disciplined focus.",
    body: "Dense, cool, and quietly polished, hematite lends itself to rituals of concentration and a pared-back aesthetic vocabulary.",
    slug: "natural-hematite-bracelet",
  },
  {
    name: "Green Quartz",
    line: "Inspired by renewal, expansion, and fresh perspective.",
    body: "The deep green tone gives it a luxurious calm, making it suited to collections that evoke movement, possibility, and measured optimism.",
    slug: "natural-green-quartz-bracelet",
  },
  {
    name: "Amethyst",
    line: "Symbolizes reflection, calm, and interior balance.",
    body: "Its violet depth has made it enduring in both jewelry and decorative arts, valued as much for its visual richness as for the atmosphere it creates.",
    slug: "natural-amethyst-bracelet",
  },
  {
    name: "Lava Stone",
    line: "Long valued for texture, resilience, and elemental strength.",
    body: "Its surface carries a stark, tactile beauty that pairs naturally with daily wear and rituals shaped by steadiness rather than display.",
    slug: "natural-lava-bracelet",
  },
];

export const rituals = [
  {
    title: "Morning Ritual",
    text: "Placed beside a watch, a notebook, and the first glass of water, the bracelet becomes a visual cue for the quality you want to carry into the day.",
  },
  {
    title: "Work Ritual",
    text: "Worn before a presentation, negotiation, or creative deep-work session, it acts as a quiet object of focus rather than a statement piece alone.",
  },
  {
    title: "Reflection Ritual",
    text: "Set down at the close of evening with a journal or book, the bracelet marks a return to stillness, evaluation, and deliberate pause.",
  },
  {
    title: "Mindfulness Ritual",
    text: "Held for a moment before travel, prayer, meditation, or breathwork, it becomes part of an environment shaped by care and attention.",
  },
];

export const journalEntries = [
  {
    slug: "history-of-tiger-eye",
    title: "The History of Tiger Eye",
    category: "Stone Notes",
    excerpt:
      "A look at how Tiger Eye moved through adornment, trade, and objects of personal symbolism.",
  },
  {
    slug: "natural-stones-through-civilizations",
    title: "Natural Stones Through Civilizations",
    category: "House Journal",
    excerpt:
      "From ritual vessels to personal jewelry, natural stones have remained part of how people materialize value and memory.",
  },
  {
    slug: "art-of-intentional-living",
    title: "The Art of Intentional Living",
    category: "Lifestyle",
    excerpt:
      "A restrained approach to daily rituals, objects, and atmospheres that support clarity without excess.",
  },
  {
    slug: "how-objects-become-symbols",
    title: "How Objects Become Symbols",
    category: "Perspective",
    excerpt:
      "Why people give lasting meaning to the things they carry, wear, and return to over time.",
  },
  {
    slug: "story-behind-pashan",
    title: "The Story Behind PASHAN",
    category: "The Brand",
    excerpt:
      "The house perspective behind turning natural stones into quiet symbols of the qualities people seek to cultivate.",
  },
];

export const journalBodies: Record<string, string[]> = {
  "history-of-tiger-eye": [
    "Tiger Eye has appeared across cultures as a material admired for its moving bands, warm depth, and unmistakable self-possession.",
    "Its appeal lives in the way it catches light without becoming loud. That balance makes it especially suited to personal adornment intended to feel grounded yet distinguished.",
    "At PASHAN, Tiger Eye is presented not as a claim but as a visual language for courage, confidence, and steadiness in motion.",
  ],
  "natural-stones-through-civilizations": [
    "Natural stones have moved through architecture, jewelry, ritual objects, and trade goods for centuries, carrying value beyond utility alone.",
    "They endure because they bridge the tactile and the symbolic. Weight, texture, rarity, and color become part of how cultures express memory and meaning.",
    "PASHAN enters that lineage through contemporary wear: distilled, elegant, and intimate.",
  ],
  "art-of-intentional-living": [
    "Intentional living is often less about adding rituals than refining what already exists: how you dress, how you begin the day, and what objects remain close.",
    "A bracelet can serve as a personal marker inside those routines. Not an answer, but a reminder of the standard you are trying to embody.",
    "The most lasting luxury often works this way - quietly, repeatedly, and with conviction.",
  ],
  "how-objects-become-symbols": [
    "Objects gain symbolic power through repetition, context, and care. A watch inherited, a pen chosen, a stone worn daily - each becomes more than material over time.",
    "That transformation does not require spectacle. It depends on use, memory, and the stories we decide matter.",
    "PASHAN bracelets are designed for that slower kind of significance.",
  ],
  "story-behind-pashan": [
    "PASHAN begins with a simple observation: people spend much of life trying to cultivate qualities they admire.",
    "Across generations, natural stones have often been connected to those aspirations. We wanted to translate that heritage into a modern house language - precise, luxurious, and respectful.",
    "The result is a collection of bracelets that act as meaningful symbols carried with intention.",
  ],
};

export const navLinks = [
  { href: "/collections", label: "Collections" },
  { href: "/stones", label: "Our Stones" },
  { href: "/rashi", label: "Rashi" },
  { href: "/brand", label: "The Brand" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Cart" },
];

export function getCollectionBySlug(slug: string) {
  return collections.find((item) => item.slug === slug);
}

export function getJournalEntryBySlug(slug: string) {
  return journalEntries.find((item) => item.slug === slug);
}
