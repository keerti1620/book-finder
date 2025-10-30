# Book Finder — Final (Verified)

This project is a ready-to-run Book Finder built with React, Vite, Tailwind CSS and Axios.
It includes:
- Pagination (10 items per page)
- Filters: author, year range, sorting
- Favorites saved in localStorage (full book details persisted)
- Deployment-ready with `gh-pages` script

## Quick start (Windows CMD / macOS / Linux)
1. Extract the ZIP to a folder (e.g., `C:\Users\...\Downloads\book-finder-final`)
2. Open terminal and navigate to the folder:
   ```
   cd /path/to/book-finder-final
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start dev server:
   ```
   npm run start
   ```
5. Open `http://localhost:5173` in your browser.

## GitHub Pages deploy
1. Update `package.json` "homepage" to `https://<your-username>.github.io/book-finder-final`
2. Commit and push to GitHub (main branch)
3. Run:
   ```
   npm run deploy
   ```
4. Open: `https://<your-username>.github.io/book-finder-final/`

## Notes
- If you encounter Tailwind version errors, run:
  ```
  npm install tailwindcss@3.4.13 postcss autoprefixer --save-dev
  npm install
  ```
- If `vite` is not recognized, ensure `node_modules` exists and reinstall: `npm install`
