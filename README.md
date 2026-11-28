# 🎂 Birthday Surprise Website

A premium, interactive single-page birthday website built with vanilla HTML, CSS, and JavaScript. Features GSAP scroll animations, canvas particle effects, and a rich set of micro-interactions.

## ✨ Features

- **Animated Hero** — staggered letter reveal with blur-to-focus effect + parallax floating shapes
- **Scroll Journey** — 6 sections with scroll-triggered GSAP animations
- **Photo Carousel** — drag-to-scroll gallery with hover tilt cards
- **Candle Blow** — tap candles to blow them out with smoke puffs + confetti explosions
- **Ambient Particles** — soft canvas-based floating particles in the background
- **Custom Cursor** — blend-mode dot that scales on interactive elements (desktop)
- **Sound Toggle** — optional background music with mute/unmute control
- **Fully Responsive** — mobile-first design, smooth on all devices

## 🚀 Quick Start

1. Open `index.html` in your browser — no build step needed!
2. For local development with live reload, use any static server:
   ```bash
   npx serve .
   ```

## 🎨 Customization

All configuration is in **`js/config.js`**. Edit these fields:

| Field | What it controls |
|---|---|
| `friendName` | The name displayed in the hero section |
| `accentColor` | Accent color (hex) — propagates everywhere |
| `messages.heroSubtitle` | Subtitle below the name |
| `messages.introLines` | Animated intro lines (array of strings) |
| `messages.wishLines` | Main birthday message lines (array) |
| `messages.closingMessage` | Closing sign-off message |
| `photos` | Array of `{src, caption}` for the photo carousel |
| `candleCount` | Number of candles on the cake |
| `surpriseMessage` | Message revealed after blowing out all candles |
| `musicPath` | Path to background music file (or `null` to disable) |
| `creditName` | Your name in the footer credit |

### Adding Your Photos

Replace the files in `assets/photos/` with your own images. Update the `photos` array in `config.js` to match your file paths and captions.

### Changing the Accent Color

Edit `accentColor` in `config.js`. Suggested palettes:
- **Warm Gold**: `#D4A053`
- **Coral**: `#E8735A`
- **Rose**: `#D4738C`
- **Violet**: `#9B72CF`
- **Teal**: `#4ECDC4`

### Adding Background Music

1. Place an audio file (MP3/OGG) in `assets/music/`
2. Set `musicPath: "assets/music/your-file.mp3"` in `config.js`
3. Music starts muted — a toggle button appears in the bottom-right corner

## 📁 Project Structure

```
├── index.html          → Main page (all sections)
├── css/
│   └── style.css       → Design system + all component styles
├── js/
│   ├── config.js       → ★ All customization points
│   ├── app.js          → Main orchestrator
│   ├── animations.js   → GSAP scroll & timeline animations
│   ├── particles.js    → Canvas confetti & ambient particles
│   ├── interactions.js → Cursor, candle blow, carousel
│   └── loader.js       → Loading screen
└── assets/
    ├── photos/         → Memory photos
    └── music/          → Optional background music
```

## 🛠 Tech Stack

- HTML5, CSS3, Vanilla JavaScript (ES6+)
- [GSAP](https://greensock.com/gsap/) + ScrollTrigger (via CDN)
- Canvas API for particle effects
- Google Fonts: Playfair Display + Inter

## 📄 License

Made with ❤️ — use freely for personal projects.
