# Random Joke

A bright, animated joke generator built with React and Vite. The app fetches safe two-part jokes from JokeAPI and presents each setup and punchline inside a polished glassmorphism interface.

![Random Joke application preview](./public/app-preview.png)

## Highlights

- Fetches a fresh two-part joke on initial load
- Generates another joke with a single button click
- Filters out NSFW, religious, political, racist, sexist, and explicit jokes
- Displays the joke category when it is available
- Uses animated gradients, floating glow shapes, glass effects, and 3D hover depth
- Includes responsive layouts for desktop and mobile
- Respects the user's reduced-motion preference

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES modules)
- CSS3 animations and glassmorphism
- JokeAPI v2
- Oxlint

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local address shown by Vite, usually:

```text
http://localhost:5173
```

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the project |

## How It Works

The `Joker` component sends a request to JokeAPI using this configuration:

```text
https://v2.jokeapi.dev/joke/Any?type=twopart&blacklistFlags=nsfw,religious,political,racist,sexist,explicit
```

The API response is mapped to:

- `setup` — the opening part of the joke
- `delivery` — the punchline
- `category` — the joke category

The first request runs when the component mounts. Clicking **Get another joke** runs the same request again and updates the displayed joke.

## Project Structure

```text
Random Joke/
├── public/
│   ├── app-preview.png
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── joke.jsx
│   ├── joker.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Customization

- Update joke filtering or API options in `src/joke.jsx`
- Change colors, animation timing, card dimensions, and responsive behavior in `src/joker.css`
- Replace the preview image in `public/app-preview.png`

## Production Build

```bash
npm run build
npm run preview
```

The optimized files are generated in `dist/`.

## API

Jokes are provided by [JokeAPI](https://v2.jokeapi.dev/). An internet connection is required to load or refresh jokes.
