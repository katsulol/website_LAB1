# Terra & Tone — Architectural Interior Paint Colors

A clean, interactive webpage for exploring house interior paint colors, built with **HTML, CSS, and vanilla JavaScript**.

## Features

- **Live Wall & Light Studio**: Repaint a CSS-illustrated architectural room vignette in real time, toggle between **Morning Daylight** and **Evening Lamp** lighting, or test any bespoke hex color using the **Custom Tint** picker (with automatic LRV estimation).
- **Click-to-Preview Fan Deck**: Click any of the 12 curated paint cards to immediately preview it on the studio wall.
- **Filter & Search**: Filter the Fan Deck by mood (*Neutrals*, *Botanicals*, *Warm & Earthy*, *Deep & Moody*) or search by name, code, undertone, or finish.
- **Sample Kit & Clipboard**: Save favorite shades to a persistent **Sample Kit** (`localStorage`), copy individual hex codes, or copy your entire saved palette.
- **60·30·10 Room Pairings & Finishes Guide**: Visual proportion bars for Living Room, Kitchen, and Primary Suite palettes, plus a sheen comparison.

## Project Structure

```text
website/
├── index.html   # Semantic markup, studio controls, and fan deck
├── styles.css   # Editorial layout, CSS room illustration, and responsive styles
├── app.js       # Fan deck filtering, custom tinting, sample kit, and clipboard actions
├── script.sh    # Helper script to initialize or push updates to GitHub
└── README.md    # Project documentation
```

## Preview

Open `index.html` directly in any modern web browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
