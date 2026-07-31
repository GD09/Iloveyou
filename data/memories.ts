export interface MemoryTimelineItem {
  id: number;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  location?: string;
  image?: string;
  tag: string;
}

export const timelineMemories: MemoryTimelineItem[] = [
  {
    id: 1,
    date: "First Glance",
    title: "We Met",
    subtitle: "The moment the world stood still",
    description: "Our eyes locked across the room, and in that single fraction of a second, the universe rewrote our destiny forever.",
    location: "The Cozy Cafe",
    tag: "Beginning",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80"
  },
  {
    id: 2,
    date: "Late Night Talks",
    title: "We Talked",
    subtitle: "Losing track of time until sunrise",
    description: "Hours passed like minutes. We shared secrets, childhood memories, and crazy dreams under a starry midnight sky.",
    location: "Rooftop Terrace",
    tag: "Connection",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80"
  },
  {
    id: 3,
    date: "Pure Joy",
    title: "We Laughed",
    subtitle: "Inside jokes and belly laughs",
    description: "That unforgettable evening when we laughed so hard our cheeks hurt. I knew then that your happiness was my life's mission.",
    location: "Downtown Park",
    tag: "Joy",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80"
  },
  {
    id: 4,
    date: "Unshakable Bond",
    title: "We Became Best Friends",
    subtitle: "Two souls, one rhythm",
    description: "You became the first person I wanted to tell good news to, and the only person I wanted near when things got tough.",
    location: "Everywhere",
    tag: "Friendship",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
  },
  {
    id: 5,
    date: "Forever Starts Now",
    title: "We Fell in Love",
    subtitle: "A heartbeat that whispers your name",
    description: "It wasn't a sudden explosion—it was a beautiful realization that I could never imagine a future without you by my side.",
    location: "Under Sunset Skies",
    tag: "Forever Love",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800&q=80"
  }
];

export interface GalleryPhoto {
  id: number;
  title?: string;
  caption: string;
  date: string;
  url: string;
  rotateDeg?: number;
  location?: string;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 1,
    title: "Sunset Whispers",
    caption: "Chasing golden hour by the ocean shore.",
    date: "Summer Memory",
    location: "Cozy Beach",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    rotateDeg: -4
  },
  {
    id: 2,
    title: "Coffee & Smiles",
    caption: "Your morning dimple before your first sip.",
    date: "Sunday Brunch",
    location: "Corner Cafe",
    url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80",
    rotateDeg: 3
  },
  {
    id: 3,
    title: "Under Starry Skies",
    caption: "Counting shooting stars and wishing for forever.",
    date: "Midnight Escape",
    location: "Hilltop View",
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    rotateDeg: -2
  },
  {
    id: 4,
    title: "Rainy Day Hugs",
    caption: "Warm blankets, hot cocoa, and your soft head on my chest.",
    date: "Cozy Afternoons",
    location: "Home",
    url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80",
    rotateDeg: 5
  },
  {
    id: 5,
    title: "Roadtrip Dreams",
    caption: "Wind in our hair, endless playlists, and open highways.",
    date: "Weekend Getaway",
    location: "Pacific Highway",
    url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
    rotateDeg: -3
  },
  {
    id: 6,
    title: "First Anniversary",
    caption: "Looking at you and realizing I love you more each day.",
    date: "Special Milestone",
    location: "Garden Restaurant",
    url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80",
    rotateDeg: 4
  }
];
