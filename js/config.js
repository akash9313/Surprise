/* ==========================================================================
   CONFIG.JS — Friendship Day Website Configuration
   ===========================================================================
   ★ EDIT THIS FILE to customize the website for your best friend / squad!
   All customization points are gathered here — names, messages, memories,
   inside jokes, and colors.
   ========================================================================== */

const CONFIG = {
  // ─── Friend's Name / Squad Name ─────────────────────────────────────────
  // Single friend name (e.g., "Alex", "Bestie") or group name ("The Dream Team")
  friendName: "My Brothers",

  // ─── Accent Color & Theme ────────────────────────────────────────────────
  // Rich golden amber & vibrant coral palette. Options:
  // Amber Gold: "#FFB703" | Sunset Coral: "#FB8500" | Electric Violet: "#7209B7"
  accentColor: "#FFB703",

  // ─── Section Messages ──────────────────────────────────────────────────
  messages: {
    // Hero subtitle
    heroSubtitle: "To the ones who make every moment unforgettable! 🤝✨",

    // Intro lines (staggered reveal)
    introLines: [
      "Good friends know your stories...",
      "Best friends helped you write them.",
      "Through late-night talks, endless laughs, and crazy adventures,",
      "today is all about celebrating US!"
    ],

    // Heartfelt wishes section
    wishesHeading: "A Toast to Our Friendship 🥂",
    wishLines: [
      "To the 3 AM phone calls when life gets wild,",
      "to the inside jokes that make zero sense to anyone else,",
      "and to the unspoken understanding that we always have each other's back —",
      "thank you for being my anchor, my hype team, and my partner in chaos.",
      "Life is infinitely brighter and louder with you in it.",
      "Here's to staying unhinged, unstoppable, and inseparable forever.",
      "Happy Friendship Day, legends! 💛⚡"
    ],

    // Closing section
    closingMessage: "Bonded for life — no return policy! 🔒❤️",
    closingSubtext: "Cheers to infinite more memories, laughter, and crazy plans 🥂"
  },

  // ─── Polaroid Memories Wall ─────────────────────────────────────────────
  // Images located in assets/photos/
  memories: [
    {
      image: "assets/photos/image.png",
      title: "Unforgettable Moments",
      caption: "Every memory with you is a treasure 💖✨"
    },
    {
      image: "assets/photos/image copy.png",
      title: "Partners in Crime",
      caption: "Always up to something legendary together ⚡"
    },
    {
      image: "assets/photos/image copy 2.png",
      title: "Pure Joy",
      caption: "Smiles that light up the whole world 🌟"
    },
    {
      image: "assets/photos/image copy 3.png",
      title: "Golden Memories",
      caption: "The best times are the ones shared with you 🌅"
    },
    {
      image: "assets/photos/image copy 4.png",
      title: "Late Night Talks",
      caption: "Deep conversations and endless laughs 🌙"
    },
    {
      image: "assets/photos/image copy 5.png",
      title: "Unstoppable Squad",
      caption: "Side by side through thick and thin 💪"
    },
    {
      image: "assets/photos/image copy 6.png",
      title: "Crazy Adventures",
      caption: "Turning ordinary days into epic stories 🚀"
    },
    {
      image: "assets/photos/image copy 7.png",
      title: "Good Vibes Only",
      caption: "Laughter that makes our stomachs hurt 🤣"
    },
    {
      image: "assets/photos/image copy 8.png",
      title: "Forever Besties",
      caption: "An unbreakable bond that lasts a lifetime 🔒❤️"
    },
    {
      image: "assets/photos/image copy 9.png",
      title: "Core Memories",
      caption: "Moments we will talk about for years to come 📸"
    },
    {
      image: "assets/photos/image copy 10.png",
      title: "The Hype Squad",
      caption: "Always cheering each other on 📣"
    },
    {
      image: "assets/photos/image copy 11.png",
      title: "Secret Keepers",
      caption: "You know all my secrets and stay anyway 🤫"
    },
    {
      image: "assets/photos/image copy 12.png",
      title: "Celebration Mood",
      caption: "Making every single day feel like a festival 🎉"
    },
    {
      image: "assets/photos/image copy 13.png",
      title: "Unfiltered Friendship",
      caption: "Real, genuine, and 100% authentic 💛"
    },
    {
      image: "assets/photos/image copy 14.png",
      title: "Endless Laughs",
      caption: "Here's to a lifetime of more memories together 🥂"
    }
  ],

  // ─── Friendship Ceremony & Badges ────────────────────────────────────────
  friendshipBands: [
    { id: 1, label: "Loyalty Thread", color: "#FFB703", badge: "The Midnight Therapist 🌙" },
    { id: 2, label: "Laughter Knot", color: "#FB8500", badge: "The Chaos Specialist ⚡" },
    { id: 3, label: "Secret Keeper", color: "#F72585", badge: "Partner in Crime 🕵️‍♂️" },
    { id: 4, label: "Hype Booster", color: "#4CC9F0", badge: "The Ultimate Hype Leader 🚀" }
  ],
  surpriseMessage: "🏆 CERTIFICATE OF EPIC FRIENDSHIP: You are officially awarded 100% Lifetime Bestie Status! Never change! 🔥🎉",

  // ─── Inside Jokes & Vibe Check Cards ─────────────────────────────────────
  insideJokes: [
    "Remember that time we said 'just 5 minutes' and stayed up till dawn? 🌅",
    "Our ability to communicate entirely through eye contact is scary 👁️💬",
    "You are the only person who knows all my secrets and still hangs out with me 🤫",
    "We don't need a filter — our real life is chaotic enough! 📸🔥",
    "If we ever get arrested, you know who planned it and who panicked! 🚨😂",
    "Thanks for always listening to my 10-minute long voice notes at 2x speed 🎧⚡"
  ],

  // ─── Audio Settings ─────────────────────────────────────────────────────
  // Background music path (set to null if no audio file, or relative path)
  musicPath: null,

  // ─── Credit ─────────────────────────────────────────────────────────────
  creditName: "Akash",
  creditYear: new Date().getFullYear()
};
