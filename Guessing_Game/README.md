# PokéGuess

PokéGuess is a browser-based Pokémon guessing game built with React and Vite. Identify a mystery Pokémon using up to five hints, and earn more points by guessing earlier. Pokémon data is provided by the [PokéAPI](https://pokeapi.co/).

## Features

- Five progressive hints, from a Pokémon's generation to its type and silhouette.
- Autocomplete suggestions for Pokémon names.
- Scores and game progress saved in the browser.

## Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (npm is included with Node.js).
- An internet connection to load Pokémon data from PokéAPI.

## Install and run

The app's dependencies are listed in the project root and in `guessing-game`. From the project root, install both sets and start the development server:

```bash
npm install
cd guessing-game
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Other commands

Run these from the `guessing-game` directory:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Check the code with ESLint. |

---

## Original project proposal

Final CSP Idea Using PokeAPI
======================

- Have a guessing game that returns a mystery pokemon that you must guess with hints and each layer (1-5) returns more data about it.
in this fashion:
1 (very broad hint)
2 (2/10 obvious) and so on so forth down the line
3 
4
5 (the most obvious you can get without giving it away)

- Guessing at different points should grant a certain amount of points, if you guess on the first hint you get 5pts, if you guess on the 5th hint you get 1pt and everything in between is the same formula (If you don't get it at all you get 0pts)
Give one guess per hint 

Format it like this:

| Hint # | Difficulty | Logic / Transformation |
| :--- | :--- | :--- |
| 1 | Extreme | The generation the pokemon is from: Map the ID from the API to match the Pokédex for each generation|
| 2 | Hard | The Stats: Transform the stats array into a "Highest Stat" label. |
| 3 | Medium | The Talent: List all abilities from the array. |
| 4 | Easy | The Typing: Map the types array (e.g., "Grass / Poison"). |
| 5 | Giveaway | **The Silhouette**  |


---

Wireframe for the rough foundation of design for the app

![Wireframe for design](image.png)

---

<!-- And if I'm feeling extra crazy I'll try to add this in to the project:

[Yes, you can extract color data directly from a sprite using the HTML5 Canvas API, which is a powerful way to meet your project's "Transformation" requirement without needing an external dataset. 
Medium
Medium
 +1
Instead of just displaying the sprite, you can use JavaScript to "read" its pixels, find the most dominant colors, and present them as a Color Palette hint. 
Reddit
Reddit
 +1
🎨 How to Implement Color Extraction in React
To do this, you'll create an "invisible" canvas, draw the sprite onto it, and loop through the pixel data to identify the most frequent RGB values. 
Medium
Medium
 +1
Load the Sprite: Use the sprites.front_default URL from your PokeAPI result.
Draw to Canvas: Draw the image onto a hidden <canvas> element.
Get Pixel Data: Use the getImageData() method to retrieve an array of every pixel's RGBA values.
Transformation: Filter out transparent pixels (where Alpha is 0) and group similar colors to find the "Top 3" most common ones. 
Reddit
Reddit
 +1
🛠️ Updated 5-Hint Structure with "Color Palette"
This adds a highly technical, visual step to your project that looks great in a presentation. 
Hint # 	Category	Technical Transformation
1	The Vitals	Display base_experience and formatted weight.
2	The Stats	Find the stat.name with the highest base_stat.
3	The Palette	New: Extract the top 3 dominant colors from the sprite and show them as colored circles.
4	The Typing	Map the types array (e.g., "Water / Ice").
5	The Reveal	Show the Silhouette (Sprite with brightness(0) filter).
🚀 Recommended Library: colorthief
If you want to save time and ensure your code is robust for the final project, you can use a library like Color Thief. It handles the complex math of "color quantization" for you, allowing you to focus on the React components.]
- Everything in the square bracket was a suggestion by AI on how to execute an idea I had for getting the main color from the pokemon sprite to use as a hint -->