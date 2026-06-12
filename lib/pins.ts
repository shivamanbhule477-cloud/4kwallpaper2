export type Pin = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  aspectRatio: number;
  category: string;
  author: string;
  avatarUrl: string;
};

export const filters = [
  "All ideas",
  "Interiors",
  "Food",
  "Style",
  "Travel",
  "Color",
  "Handmade"
];

export const pins: Pin[] = [
  {
    id: "warm-minimal-kitchen",
    title: "Warm minimal kitchen shelves",
    description:
      "Open shelving, pale stone, and quiet everyday objects arranged for a calm kitchen moodboard.",
    imageUrl:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.75,
    category: "Earthy space inspo",
    author: "Mara Stone",
    avatarUrl: "https://picsum.photos/seed/mara-stone/96/96"
  },
  {
    id: "cherry-red-table",
    title: "Cherry red cafe table",
    description:
      "A saturated table detail that keeps the palette simple and lets one red accent carry the frame.",
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.8,
    category: "Cherry red",
    author: "Ari Vale",
    avatarUrl: "https://picsum.photos/seed/ari-vale/96/96"
  },
  {
    id: "linen-fashion-study",
    title: "Linen fashion study",
    description:
      "Soft natural fabric, relaxed layers, and editorial lighting for an easy wardrobe board.",
    imageUrl:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.667,
    category: "Preppy look",
    author: "Nina Brooks",
    avatarUrl: "https://picsum.photos/seed/nina-brooks/96/96"
  },
  {
    id: "summer-fruit-board",
    title: "Summer fruit board",
    description:
      "A bright edible color study with stone fruit, citrus, and casual table styling.",
    imageUrl:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 1,
    category: "Fresh recipes",
    author: "Theo Hart",
    avatarUrl: "https://picsum.photos/seed/theo-hart/96/96"
  },
  {
    id: "botanical-window",
    title: "Botanical window corner",
    description:
      "Layered greens and soft daylight turn a compact corner into a plant-forward idea board.",
    imageUrl:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.75,
    category: "Plant corner",
    author: "June Ellis",
    avatarUrl: "https://picsum.photos/seed/june-ellis/96/96"
  },
  {
    id: "coastal-tiles",
    title: "Coastal blue tile detail",
    description:
      "Graphic tile, crisp blue, and sun-washed texture for a compact renovation reference.",
    imageUrl:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.75,
    category: "Tile ideas",
    author: "Iris Cole",
    avatarUrl: "https://picsum.photos/seed/iris-cole/96/96"
  },
  {
    id: "market-flowers",
    title: "Market flower bundle",
    description:
      "Loose florals and paper wrap photographed as a soft, giftable color palette.",
    imageUrl:
      "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.667,
    category: "Flower market",
    author: "Rae Morgan",
    avatarUrl: "https://picsum.photos/seed/rae-morgan/96/96"
  },
  {
    id: "ceramic-coffee",
    title: "Ceramic coffee ritual",
    description:
      "Handmade ceramic texture and morning light for a slow kitchen ritual board.",
    imageUrl:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.8,
    category: "Coffee ritual",
    author: "Lena Park",
    avatarUrl: "https://picsum.photos/seed/lena-park/96/96"
  },
  {
    id: "desert-arch",
    title: "Desert arch walk",
    description:
      "Warm stone, open sky, and a simple travel composition for a future trip board.",
    imageUrl:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.75,
    category: "Weekend trip",
    author: "Owen Reed",
    avatarUrl: "https://picsum.photos/seed/owen-reed/96/96"
  },
  {
    id: "studio-portrait",
    title: "Studio portrait lighting",
    description:
      "A clean portrait reference with warm skin tones, simple styling, and direct composition.",
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.667,
    category: "Portrait mood",
    author: "Sol Kim",
    avatarUrl: "https://picsum.photos/seed/sol-kim/96/96"
  },
  {
    id: "workspace-palette",
    title: "Quiet workspace palette",
    description:
      "A desk setup built from warm neutrals, tidy tools, and natural light.",
    imageUrl:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 1,
    category: "Desk setup",
    author: "Eli North",
    avatarUrl: "https://picsum.photos/seed/eli-north/96/96"
  },
  {
    id: "green-salad",
    title: "Crisp green salad plate",
    description:
      "A simple recipe frame with leaf texture, citrus notes, and a fresh lunch palette.",
    imageUrl:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.8,
    category: "Lunch idea",
    author: "Mika Lane",
    avatarUrl: "https://picsum.photos/seed/mika-lane/96/96"
  },
  {
    id: "gallery-wall",
    title: "Layered gallery wall",
    description:
      "A framed art arrangement with warm whites, black lines, and flexible room styling.",
    imageUrl:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.75,
    category: "Wall ideas",
    author: "Tara Quinn",
    avatarUrl: "https://picsum.photos/seed/tara-quinn/96/96"
  },
  {
    id: "street-style-red",
    title: "Street style red accent",
    description:
      "A city outfit reference where one red piece anchors a monochrome look.",
    imageUrl:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.667,
    category: "Red accent",
    author: "Cora Day",
    avatarUrl: "https://picsum.photos/seed/cora-day/96/96"
  },
  {
    id: "mountain-cabin",
    title: "Mountain cabin morning",
    description:
      "Wood, fog, and a quiet view for travel saves and cabin interior boards.",
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.75,
    category: "Cabin stay",
    author: "Finn Ash",
    avatarUrl: "https://picsum.photos/seed/finn-ash/96/96"
  },
  {
    id: "handmade-clay",
    title: "Handmade clay vessels",
    description:
      "Neutral ceramics with visible hand marks and a calm studio table composition.",
    imageUrl:
      "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 1,
    category: "Handmade",
    author: "Vera Moss",
    avatarUrl: "https://picsum.photos/seed/vera-moss/96/96"
  },
  {
    id: "golden-bakery",
    title: "Golden bakery stack",
    description:
      "Buttery pastry texture and bakery counter color for a weekend recipe save.",
    imageUrl:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.8,
    category: "Bake list",
    author: "Hana West",
    avatarUrl: "https://picsum.photos/seed/hana-west/96/96"
  },
  {
    id: "reading-nook",
    title: "Soft reading nook",
    description:
      "Layered cushions, low light, and a compact corner made for saving slow moments.",
    imageUrl:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: 0.75,
    category: "Reading nook",
    author: "Noa Field",
    avatarUrl: "https://picsum.photos/seed/noa-field/96/96"
  }
];

export function getPinById(id: string) {
  return pins.find((pin) => pin.id === id);
}
