# Terra & Tone — Architectural Interior Paint Colors

A clean, interactive webpage for exploring house interior paint colors, built **exclusively with HTML and CSS** (no JavaScript).

## Features

- **Live Wall & Light Studio (Pure CSS)**: Uses `:checked` radio and checkbox selectors to repaint a CSS-illustrated architectural room vignette in real time, update pigment details (hex code, LRV, undertone, and pairing tips), and toggle between **Morning Daylight** and **Evening Lamp** lighting.
- **Interactive Fan Deck Hero**: Layered paint chips that fan open on hover.
- **Interior Fan Deck**: 12 curated interior shades with finish tags (*Matte*, *Eggshell*, *Satin*, *Limewash*) and Light Reflectance Value (LRV) indicator bars.
- **60·30·10 Room Pairings**: Visual proportion bars showing dominant wall, millwork/cabinetry, and accent color formulas for Living Room, Kitchen, and Primary Suite spaces.
- **Finishes Guide**: Quick comparison of Velvet Matte, Soft Eggshell, and Architectural Satin sheens.

## Project Structure

```text
website/
├── index.html   # Semantic markup and pure-CSS interactive controls
├── styles.css   # Editorial layout, CSS room illustration, and :checked state rules
└── README.md    # Project documentation
```

## Preview

Open `index.html` directly in any modern web browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
