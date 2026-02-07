// ❤️ Valentine Configuration
// Names come from .env — set NEXT_PUBLIC_GIRLFRIEND_NAME and NEXT_PUBLIC_SENDER_NAME there
export const valentineConfig = {
  name: process.env.NEXT_PUBLIC_GIRLFRIEND_NAME || "My Love",
  senderName: process.env.NEXT_PUBLIC_SENDER_NAME || "Your Baby",

  // Valentine's Week Days Configuration
  // Add your surprise content for each day here!
  days: {
    "rose-day": {
      date: "2026-02-07",
      title: "Rose Day",
      emoji: "🌹",
      unlocked: true,
      tagline: "A rose for the most beautiful soul I know",
      message:
        "The moment my eyes met yours, I felt a pull as ancient and certain as the bee to the bloom. In the garden of my life, you are the masterpiece: your smile has the velvet grace of a rose, your eyes hold the golden warmth of a sunflower, and your spirit carries the serene purity of a lotus. I promise to be your faithful gardener to nourish your dreams and shield you from every thorn. Happy Rose Day, my love.",
      color: "from-red-900 via-rose-700 to-pink-500",
      bgColor: "bg-gradient-to-br from-[#1a0000] via-[#2d0a0a] to-[#1a0000]",
    },
    "propose-day": {
      date: "2026-02-08",
      title: "Propose Day",
      emoji: "💍",
      unlocked: false,
      tagline: "Coming soon...",
      message: "",
      color: "from-purple-900 via-pink-700 to-rose-500",
      bgColor: "bg-gradient-to-br from-[#1a001a] via-[#2d0a2d] to-[#1a001a]",
    },
    "chocolate-day": {
      date: "2026-02-09",
      title: "Chocolate Day",
      emoji: "🍫",
      unlocked: false,
      tagline: "Coming soon...",
      message: "",
      color: "from-amber-900 via-yellow-800 to-orange-600",
      bgColor: "bg-gradient-to-br from-[#1a0f00] via-[#2d1a0a] to-[#1a0f00]",
    },
    "teddy-day": {
      date: "2026-02-10",
      title: "Teddy Day",
      emoji: "🧸",
      unlocked: false,
      tagline: "Coming soon...",
      message: "",
      color: "from-orange-900 via-amber-700 to-yellow-500",
      bgColor: "bg-gradient-to-br from-[#1a1000] via-[#2d1f0a] to-[#1a1000]",
    },
    "promise-day": {
      date: "2026-02-11",
      title: "Promise Day",
      emoji: "🤞",
      unlocked: false,
      tagline: "Coming soon...",
      message: "",
      color: "from-blue-900 via-indigo-700 to-purple-500",
      bgColor: "bg-gradient-to-br from-[#00001a] via-[#0a0a2d] to-[#00001a]",
    },
    "hug-day": {
      date: "2026-02-12",
      title: "Hug Day",
      emoji: "🤗",
      unlocked: false,
      tagline: "Coming soon...",
      message: "",
      color: "from-green-900 via-emerald-700 to-teal-500",
      bgColor: "bg-gradient-to-br from-[#001a0a] via-[#0a2d1a] to-[#001a0a]",
    },
    "kiss-day": {
      date: "2026-02-13",
      title: "Kiss Day",
      emoji: "💋",
      unlocked: false,
      tagline: "Coming soon...",
      message: "",
      color: "from-pink-900 via-rose-600 to-red-400",
      bgColor: "bg-gradient-to-br from-[#1a000f] via-[#2d0a1f] to-[#1a000f]",
    },
    "valentines-day": {
      date: "2026-02-14",
      title: "Valentine's Day",
      emoji: "❤️",
      unlocked: false,
      tagline: "Coming soon...",
      message: "",
      color: "from-red-800 via-rose-600 to-pink-400",
      bgColor: "bg-gradient-to-br from-[#1a0005] via-[#2d0a15] to-[#1a0005]",
    },
  },
};

export type DayKey = keyof typeof valentineConfig.days;

export const dayOrder: DayKey[] = [
  "rose-day",
  "propose-day",
  "chocolate-day",
  "teddy-day",
  "promise-day",
  "hug-day",
  "kiss-day",
  "valentines-day",
];
