# Katherine Sweet — Portfolio (Local files)

This is a simple static multi-page portfolio scaffold for Katherine (Katie) Sweet.

What's included
- `index.html` — homepage with hero and CTA
- `about.html` — bio and skills
- `resume.html` — education, experience, skills, awards
- `projects.html` — two project cards with placeholders
- `contact.html` — contact information + form (client-side validation)
- `thankyou.html` — simple confirmation page
- `styles.css` — single shared stylesheet
- `scripts.js` — mobile nav toggle + password match validation
- `images/` — placeholder images (SVGs saved as .jpg placeholders)
- `.prompt/dev_notes.md` — AI prompts log template with first entry populated

How to run locally
1. Open the folder in File Explorer and double-click `index.html` to open in your default browser.

Or open from PowerShell:
```powershell
Start-Process "c:\Users\Katie\Downloads\Blog_Aidd\index.html"
```

If you prefer to run a local server (recommended for development):
```powershell
cd 'c:\Users\Katie\Downloads\Blog_Aidd'
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Where to edit content
- Replace placeholder text in the HTML files (search for `<!-- TODO:` comments).
- Replace images in `images/` with real photos and screenshots. Update `img` src values if filenames change.
- Update contact links (email, LinkedIn, GitHub) across pages.

Notes & accessibility
- Nav toggle is keyboard accessible (aria-expanded and aria-controls). Test via keyboard (Tab) and screen reader if available.
- Form uses native HTML validation plus a small script to ensure password confirmation matches.
- Colors use CSS variables at the top of `styles.css` for easy updates.

Known issues / next steps
- Replace placeholder images with real assets (SVG files were inlined into .jpg files for convenience).
- Add a real resume PDF and link to it from `resume.html`.
- Expand `.prompt/dev_notes.md` with additional AI prompts and a personal reflection.

If you'd like, I can:
- Start a local HTTP server here and open the site in a browser preview, or
- Replace the placeholder images with properly-typed SVG or PNG files.

