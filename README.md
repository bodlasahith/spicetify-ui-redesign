# Playbar Control: a Spotify UI redesign for Spicetify

A single Spicetify extension that rebuilds Spotify's playbar and adds a numbered artist-discography carousel, a "Browse All" overlay and a categorized sidebar.

![Artist page with the discography carousel, custom sidebar and custom playbar](src/images/artist-discography.png)

**Install:** from the Spicetify Marketplace (search "Playbar Control", once listed), or see [Installation](#installation).

**Technically interesting:** every Spotify request on artist pages goes through one controller (`src/discographyController.ts`): a small state machine (one ArtistView call, a cooldown, then delayed batched hydration) that aborts on navigation, built to keep big discographies from tripping Spotify's 429 rate limits.

## What’s Included

### 1) Custom Playbar (full replacement)

- Replaces the default Spotify playbar
- Custom controls (play/pause, prev/next, shuffle, repeat, queue, lyrics, PiP, fullscreen)
- Custom progress bar with drag-to-seek
- Custom volume slider with dynamic icons
- Track info popup with clickable title/artist and context menu

### 2) Playbar Toggle (UI rearrangements)

- Toggle button to swap or rearrange built-in controls
- On/off state tracking
- Fully customizable swap/move logic

### 3) Artist Discography Carousel

- Custom horizontal carousel on artist pages
- Numbered chips (1, 2, 3, …) to avoid placeholder album names
- Lazy hydration: album details fetched on-demand with a long delay
- Centralized request controller to reduce 429s
- Optional paged fallback using the public artist albums endpoint

### 4) Custom Library Overlay

- “Browse”/Library overlay with curated category tiles
- Uses live DOM links when available
- Smooth carousel layout for categories

### 5) Custom Sidebar

- Categories for Liked Songs, Playlists, Albums, Podcasts & Shows
- Uses Spotify internal APIs when available
- Falls back to DOM extraction when API access is unavailable
- Searchable and expandable folders

---

## Installation

### Option A: Spicetify Marketplace

Open Marketplace in Spotify, search for **Playbar Control**, click Install. (Pending listing; see the repo's open PR.)

### Option B: prebuilt file

1. Download [`marketplace/playbar-toggle.js`](marketplace/playbar-toggle.js) into your Spicetify Extensions folder:
   - Linux/macOS: `~/.config/spicetify/Extensions/`
   - Windows: `%APPDATA%\spicetify\Extensions\`
2. Enable it and apply:

   ```bash
   spicetify config extensions playbar-toggle.js
   spicetify apply
   ```

### Option C: build from source

Requires Node.js + npm and the Spicetify CLI.

```bash
git clone https://github.com/bodlasahith/spicetify-ui-redesign.git
cd spicetify-ui-redesign
npm install
npm run build          # builds and copies playbar-toggle.js into your Spicetify Extensions folder
spicetify config extensions playbar-toggle.js
spicetify apply
```

---

## Development

```bash
npm run watch
npm run typecheck      # tsc --noEmit; types for the Spicetify global are in src/types/spicetify.d.ts
```

---

## Discography Pipeline (Rate‑limit safe)

All Spotify requests are centralized in src/discographyController.ts to prevent 429s:

- ArtistView (single request)
- Lazy hydration (on click, after long delay)
- Abort on artist change to avoid overlap
- Optional paging via /v1/artists/{id}/albums

---

## Customization

Edit src/app.tsx and modify these functions:

### applyRearrangements()

```ts
function applyRearrangements(): void {
  swapElements('[data-testid="lyrics-button"]', '[data-testid="control-button-queue"]');
  moveElementAfter('[data-testid="pip-toggle-button"]', '[data-testid="fullscreen-mode-button"]');
}
```

### revertRearrangements()

```ts
function revertRearrangements(): void {
  swapElements('[data-testid="control-button-queue"]', '[data-testid="lyrics-button"]');
}
```

### Available button selectors

- [data-testid="lyrics-button"] — Lyrics
- [data-testid="control-button-queue"] — Queue
- [data-testid="pip-toggle-button"] — Mini Player
- [data-testid="fullscreen-mode-button"] — Fullscreen
- [data-testid="control-button-repeat"] — Repeat
- [data-restore-focus-key="device_picker"] — Device Picker

### Available layout helpers

- swapElements(selector1, selector2)
- moveElementAfter(elementSelector, referenceSelector)
- moveElementBefore(elementSelector, referenceSelector)

---

## Build Output

`npm run build:marketplace` writes the minified bundle to `marketplace/playbar-toggle.js`. That file is committed because the Spicetify Marketplace installs it straight from the repo, so rebuild and commit it after changing `src/`.

---

## Credits

Inspired by https://www.youtube.com/watch?v=suhEIUapSJQ

## Screenshots

Artist page: numbered discography carousel, custom sidebar and playbar.

![Artist page](src/images/artist-discography.png)

Browse All overlay with category carousels.

![Browse All overlay](src/images/browse-overlay.png)
