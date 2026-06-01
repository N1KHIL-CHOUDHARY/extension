# Icon Assets

## How to Add Icons

Chat Navigator needs icons in three sizes:
- `icon-16.png` - 16x16 pixels
- `icon-48.png` - 48x48 pixels  
- `icon-128.png` - 128x128 pixels

## Quick Solution: Create Icons Using Online Tools

1. Go to: https://www.favicon-generator.org/ or similar
2. Create or upload an icon
3. Download it in multiple sizes
4. Save as:
   - `icon-16.png`
   - `icon-48.png`
   - `icon-128.png`

Place them in the `images/` folder.

## Alternative: Use SVG Icons

If you have the ability to generate SVG, a simple compass/navigation icon would work well for Chat Navigator's purpose.

## Placeholder Solution (Temporary)

If you can't add icons right now, the extension will still work. To use a data URL icon:

1. Open `manifest.json`
2. Change the icons section to:
```json
"icons": {
  "16": "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'><circle cx='64' cy='64' r='60' fill='%23667eea'/><text x='64' y='80' font-size='60' fill='white' text-anchor='middle' font-weight='bold'>N</text></svg>",
  "48": "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'><circle cx='64' cy='64' r='60' fill='%23667eea'/><text x='64' y='80' font-size='60' fill='white' text-anchor='middle' font-weight='bold'>N</text></svg>",
  "128": "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'><circle cx='64' cy='64' r='60' fill='%23667eea'/><text x='64' y='80' font-size='60' fill='white' text-anchor='middle' font-weight='bold'>N</text></svg>"
}
```

This creates a simple purple circle with an "N" for "Navigator".

## Recommended Icon Design

A good icon for Chat Navigator would include:
- A compass or navigation symbol (→)
- A magnifying glass or search symbol (🔍)
- A list or document symbol (≡)

Color suggestion: Purple (#667eea) or Teal to match the UI.
