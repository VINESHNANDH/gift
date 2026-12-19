# Birthday Website — Editable Files

## Folder structure
- `index.html` — page structure and visible sections
- `css/style.css` — colours, layout, typography, animations and responsive styling
- `js/script.js` — editable content, timeline, timer, music, cake interactions and effects

## Quick start
1. Extract the ZIP file.
2. Open the `birthday_website` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

Internet access is needed to load the Google Fonts imported by the stylesheet.

## Customize the content
Open `js/script.js` and find the `EDIT THESE` section near the top:

- `name`: name displayed on the birthday page
- `start`: start date/time for the together counter (ISO format)
- `album`: URL opened by the album button
- `note`: message shown with the typewriter effect
- `timeline`: array of memory entries (`date`, `title`, `text`, `icon`)

Available timeline icon names: `tulip`, `poppy`, `heart`, `cat`.

## Customize the design
Open `css/style.css`. The main colour variables are near the top under `:root`.
