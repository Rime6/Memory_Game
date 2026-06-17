# ChromaMatch - Memory Game

A high-fidelity React web application for a color sequence memory game. Players watch a sequence of colored tiles light up, then must click them back in the exact same order. Each successful round adds one more step to the sequence.

## Features

- **Three Pages:**
  - Home/Setup: Configure difficulty, flash speed, tile theme, and sound
  - Game: Main gameplay with real-time sequence playback and player input
  - Results: Score summary and performance feedback

- **Configuration Options:**
  - **Difficulty:** Beginner or Advanced
  - **Flash Speed:** Slow, Medium, or Fast
  - **Tile Themes:** Neon (default), Pastel, Earth
  - **Sound Effects:** Toggle on/off

- **Game Mechanics:**
  - Sequence generation with increasing length
  - Real-time tile flash animations
  - Web Audio API for sound effects (4 distinct frequencies)
  - Responsive 2x2 CSS Grid layout
  - Touch and mouse click support

- **Visual Design:**
  - Dark navy background (#0D1B2A)
  - Cyan accent (#00F5D4) with glowing effects
  - Coral secondary accent (#FF6B6B)
  - Google Fonts: Orbitron (headings), Inter (body)
  - High-contrast, sleek design with generous negative space

## Tech Stack

- **React 18** with React Router for navigation
- **Vite** for build and dev server
- **Plain CSS** (no frameworks)
- **react-icons** for UI icons
- **Google Fonts** for typography
- **Web Audio API** for sound generation

## Project Structure

```
src/
├── App.jsx                 # Main app with routing
├── index.css               # Global styles
├── main.jsx                # React entry point
├── pages/
│   ├── Home.jsx            # Setup page
│   ├── Home.css
│   ├── Game.jsx            # Main game page
│   ├── Game.css
│   ├── Results.jsx         # Results summary page
│   └── Results.css
└── hooks/
    └── useChromaMatch.js   # Custom game logic hook
```

## Setup & Installation

### Prerequisites
- Node.js 16+ and npm

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
The app will open at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## Game Rules

1. Watch the computer play a sequence of colored tiles
2. Click the tiles in the exact same order
3. Each correct sequence adds a new tile to the pattern
4. Make a mistake and it's game over
5. Try to reach the highest score!

## Performance Feedback

- **0–3 rounds:** Keep Practicing 💪
- **4–6 rounds:** Getting Sharp 🎯
- **7–10 rounds:** Memory Master 🧠
- **11+ rounds:** ChromaChampion ⚡

## Responsive Design

The game is fully responsive and works on:
- Desktop (optimized for 1920x1080+)
- Tablets (iPad, Android tablets)
- Mobile phones (iPhone, Android phones)

Tiles resize gracefully using CSS `clamp()` and viewport units.

## Accessibility

- Keyboard accessible (tiles can be interacted with)
- High contrast colors for readability
- Sound effects can be toggled
- Clear visual feedback for all interactive elements

## Color Palettes

### Neon (Default)
- Red: #FF4136
- Cyan: #00F5D4
- Yellow: #FFD700
- Green: #2ECC40

### Pastel
- Soft Pink: #FFB3C6
- Soft Blue: #A0C4FF
- Soft Yellow: #FDFFB6
- Soft Green: #B7E4C7

### Earth
- Terracotta: #C9634A
- Olive: #6B7C4C
- Sand: #D4A96A
- Stone: #7C7C7C

## Credits

Designed for university UI/UX assignment.

## License

Private - All rights reserved.
