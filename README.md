# Tsek Muna: Spot the Fake
 
> Rizal fought the lies of his day with a pen. Today the lies come as shares and screenshots.
 
**Tsek Muna** ("Check First") is a small web game that helps Filipinos practice spotting fake news. Each round shows a realistic social media post. The player decides whether it is **real** or **fake**, then sees the correct answer, a short explanation, and links to trusted sources so they can check the claim themselves.
 
**Live site:** https://tsek-muna.vercel.app
 
## About the project
 
This is a final course requirement for **ScSc 16: The Life and Works of Jose Rizal**, under the "Modern Propagandista" project. It treats disinformation, especially false claims about Philippine sovereignty and the West Philippine Sea, as a modern form of the "social cancer" that Rizal wrote about in *Noli Me Tangere* and *El Filibusterismo*.
 
Like Rizal's essays in *La Solidaridad*, the game answers false claims with history, evidence, and verifiable sources, instead of anger.
 
**Topics covered:** the West Philippine Sea and the 2016 arbitral ruling, Rizal and Katipunan history, Rizal's novels, panic and viral-style posts, and recent news such as the fake PhilHealth payout video, Pax Silica, and the flood control controversy.
 
## Features
 
- Home screen with instructions and a Start button
- Real or Fake questions, shuffled every time you play
- Instant result with an explanation and 2 to 3 trusted sources per question
- A short Rizal connection for every answer
- Previous button to review earlier answers, and a "Review my answers" button at the end
- Score and a call to action at the end
- Disclaimer pop-up (educational, non-profit, still in development)
- Works on phones and computers, with light and dark mode
 
## Project structure
 
| File | What it does |
| --- | --- |
| `index.html` | Page structure, header, footer, and the disclaimer pop-up |
| `style.css` | All colors, fonts, spacing, and layout |
| `app.js` | Game logic (home screen, questions, review, results) |
| `questions.json` | All questions, explanations, and sources |
| `vercel.json` | Security headers for the Vercel deployment |
| `scripts/validate.js` | Checks that `questions.json` is formatted correctly |
| `.github/workflows/check.yml` | Runs the check automatically on every push or pull request |
 
## Adding or editing questions
 
Everything about the questions lives in `questions.json`. Each question looks like this:
 
```json
{
  "who": "Page name shown on the post",
  "claim": "The text of the post the player has to judge.",
  "real": false,
  "why": "Explanation shown after the player answers.",
  "riz": "A short line connecting the issue to Rizal.",
  "src": [
    ["Source title", "https://example.org/page"],
    ["Another source title", "https://example.org/other-page"]
  ]
}
```
 
Rules:
 
- `real` is `true` if the post is accurate and `false` if it is fake.
- Every question needs at least **2 sources**, and each source is `["Title", "https://link"]`.
- Source links must start with `https://`.
- Add a comma between questions, but not after the last one.
- Only add sources you have opened and read yourself.
- For fast-changing news, re-check the facts and sources before publishing.
 
To check your changes, run:
 
```
node scripts/validate.js
```
 
GitHub runs the same check automatically when you commit.
 
## Changing the design
 
- **Colors:** the `:root` block at the top of `style.css` lists the main colors. A second block just below it holds the dark-mode colors.
- **Text:** the title, footer, and disclaimer are in `index.html`.
- **Fonts:** change the Google Fonts link in `index.html` and the `font` lines in `style.css`.
 
## Running it on your computer
 
The game loads `questions.json` with `fetch`, so opening `index.html` by double-clicking it will not work. Use a small local server instead:
 
- **VS Code:** install the **Live Server** extension, then right-click `index.html` and choose **Open with Live Server**.
- **Python:** run `python -m http.server 8000` in the project folder and open http://localhost:8000.
 
## Deployment
 
The site is hosted on [Vercel](https://vercel.com) and connected to this repository. Every push to the `main` branch is deployed automatically in about a minute.
 
It is a plain static site (HTML, CSS, and JavaScript), so it needs no build command and no server.
 
## Security
 
- The site is static: no database, no login, and no user data is collected.
- `vercel.json` sets security headers, including a strict Content Security Policy, HTTPS enforcement, and protection against clickjacking.
- All text from `questions.json` is escaped before it is shown, and only `https://` links are opened.
- Because of the Content Security Policy, do not add inline `<script>` tags or `style="..."` attributes. Put code in `app.js` and styles in `style.css`, and keep images inside this repository.
 
## Disclaimer
 
Tsek Muna is made for **educational purposes only** and is a **non-profit** student project. It is not legal, medical, or financial advice, and it is not an official statement of any agency. The site is still in its early stages of development, so the design, interface, and features may be improved or added to in the future. News can change, so always read the sources yourself before sharing anything.
 
## Created by
 
**Caber, Marion Francis** and **Begonte, Ram Nicko**
BS Computer Science, 2nd Year
 
## Key sources
 
- [Permanent Court of Arbitration: South China Sea Arbitration (Case 2013-19)](https://pca-cpa.org/en/cases/7/)
- [UN Convention on the Law of the Sea](https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf)
- [National Historical Commission of the Philippines](https://nhcp.gov.ph/)
- [Tsek.ph](https://tsek.ph/)
- [VERA Files](https://verafiles.org/)
- [Rizal, J. *The Indolence of the Filipino* (Project Gutenberg)](https://gutenberg.org/cache/epub/6885/pg6885-images.html)
