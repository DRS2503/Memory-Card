# Memorization Game
 
A Pokémon memory card game built with React and Vite. Click every Pokémon once without repeating a pick. Click the same one twice and your score resets. This is a part of The Odin Project full stack course.
 
## Demo
 
<!--
  Add your demo video here. Pick one option and delete the rest:
 
  Option 1 (GitHub): edit this file on github.com, drag and drop your .mp4
  into the editor, and GitHub will insert a link that renders as a video player.
 
  Option 2 (local file): 
  <video src="./demo/demo.mp4" controls width="100%"></video>
 
  Option 3 (YouTube): 
  [![Demo video](https://img.youtube.com/vi/YOUR_VIDEO_ID/maxresdefault.jpg)](https://www.youtube.com/watch?v=YOUR_VIDEO_ID)
-->
 
_Demo video coming soon._
 
## How to Play
 
1. Twelve Pokémon cards are shown on the board.
2. Click a card to pick it. The cards shuffle after every pick.
3. Keep picking Pokémon you haven't clicked yet to raise your **Score**.
4. If you click a Pokémon you already picked, the round ends and your score resets to 0.
5. Your highest score is saved as your **Best Score** for the session.
 
## Features
 
- Pokémon data and sprites fetched live from the [PokéAPI](https://pokeapi.co/)
- Card shuffle after every click
- Current score and best score tracking
- Responsive grid layout (4 columns on desktop, 3 on tablet, 2 on mobile)
- Hover glow effect on cards
 
## Tech Stack
 
- [React 19](https://react.dev/)
- [Vite](https://vite.dev/) with `@vitejs/plugin-react`
- [ESLint](https://eslint.org/) with React Hooks and React Refresh plugins
- Plain CSS
 
## Getting Started
 
### Prerequisites
 
- [Node.js](https://nodejs.org/) (a current LTS version is recommended)
- npm
 
### Installation
 
```bash
# Clone the repository
git clone <your-repo-url>
cd memory-card
 
# Install dependencies
npm install
 
# Start the dev server
npm run dev
```
 
Then open the local URL printed in your terminal (usually `http://localhost:5173`).


## How It Works
 
- On load, `App.jsx` fetches 12 Pokémon from the PokéAPI using a fixed list of IDs.
- Clicked Pokémon IDs are stored in state. The score is the number of IDs in that list.
- Clicking an ID that's already stored updates the best score if needed, then clears the list.
- After each valid click, the Pokémon array is shuffled.
 
## Credits
 
- Pokémon data and sprites from the [PokéAPI](https://pokeapi.co/)
- Pokémon and all related names are trademarks of Nintendo, Game Freak, and The Pokémon Company. This is a fan project for learning purposes.
 
## Author
Derek Schramm
