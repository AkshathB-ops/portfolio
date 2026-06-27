# Akshath's Portfolio

A warm, aesthetic personal portfolio site. Clean, fast, no frameworks — just HTML, CSS, and JS.

---

## How to edit anything

**All your content lives in `config.js`.**
Open that file and change whatever you want — name, bio, projects, skills, links, gallery. The site rebuilds itself automatically.

### Add your photo
1. Drop your photo into this folder (e.g. `me.jpg`)
2. Open `index.html`
3. Find the line that says `<span class="avatar-initials"...`
4. Replace it with: `<img src="me.jpg" class="avatar-img" alt="Akshath">`

### Add gallery photos
In `config.js`, find the `gallery` array. Replace the placeholder items with real photos:
```js
{ src: "images/holi.jpg", caption: "Holi with the squad", color: "" },
```
Put your photos in an `images/` folder.

### Change the colour theme
Open `style.css` and edit the `:root` block at the top:
```css
:root {
  --bg: #F7F3EE;         /* page background */
  --accent: #B5714A;     /* the warm brown/orange tone */
  --text: #1C1A18;       /* main text colour */
  ...
}
```

---

## File structure

```
akshath-portfolio/
├── index.html     ← site structure (rarely need to edit)
├── config.js      ← ALL YOUR CONTENT IS HERE
├── style.css      ← design tokens + styles
├── app.js         ← reads config + builds the page
└── images/        ← put your photos here
```

---

## How to deploy

### Option 1 — GitHub Pages (free, recommended)
1. Create a new repo on GitHub (e.g. `akshath-portfolio`)
2. Upload all these files to the repo
3. Go to repo Settings → Pages → set source to `main` branch
4. Your site will be live at `https://akshathb-ops.github.io/akshath-portfolio`

### Option 2 — Netlify (free, drag & drop)
1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag this entire folder onto the Netlify dashboard
3. Done — you get a live URL instantly

### Option 3 — Vercel (free)
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repo
3. Deploys automatically on every push

---

## To update the site after deployment
- Edit `config.js` with your new content
- Re-upload / push to GitHub
- The live site updates automatically (on Netlify/Vercel)
