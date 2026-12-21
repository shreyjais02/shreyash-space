# Shreyash Jaiswal — Portfolio

A fast, static portfolio in a Swiss-typography style. Plain HTML, CSS and a little JavaScript. There is no build step and no dependencies.

Live site: https://shreyjais02.github.io/shreyash-space/

## Editing the content

Everything is written directly in [`index.html`](index.html). Open it and change the text.

| To change | Look for |
|---|---|
| Hero line, focus, currently | `<section class="hero">` |
| "Who I am / What I've done / What I'm after" | `<section class="skim">` |
| Headline numbers | `<section class="stats">` |
| A job | an `<article class="it">` inside `id="experience"` (copy one and edit it) |
| A project | an `<article class="it">` inside `id="projects"` |
| Skills | `<div class="sk">` |
| Email, LinkedIn, GitHub | `id="contact"` (and the `sameAs` list in the JSON-LD block at the top) |

### Adding a project link later

Inside the project's `<article>`, add this after the `<p class="tags">` line:

```html
<p class="stack"><a href="https://github.com/you/repo" target="_blank" rel="noopener">View on GitHub &#8599;</a></p>
```

### Adding your photo

Save a portrait as `assets/portrait.jpg` (about 480 × 600, portrait orientation). It appears automatically in the About section as a black-and-white image. Until the file exists, the slot stays hidden.

### Updating the résumé

Replace `Shreyash Jaiswal Resume.pdf` with the new file and keep the same name. If you rename it, update the three `href="Shreyash%20Jaiswal%20Resume.pdf"` links (spaces are written as `%20`).

## Changing the look

Colours, fonts and spacing are variables at the top of [`assets/style.css`](assets/style.css).

## Print / Save as PDF

Press `Ctrl+P` (or `Cmd+P`) and choose **Save as PDF**. A print stylesheet hides the navigation and produces a clean A4 version of the site.

## Hosting on GitHub Pages

1. Push these files to the `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute or two the site is live at `https://shreyjais02.github.io/shreyash-space/`.

### Using a custom domain later

1. Buy the domain and add the DNS records GitHub lists under **Settings → Pages**.
2. Enter the domain in **Settings → Pages → Custom domain**.
3. In `index.html`, replace `https://shreyjais02.github.io/shreyash-space/` with the new URL (the `canonical`, `og:url`, `og:image`, `twitter:image` tags and the JSON-LD `url`). Do the same in `robots.txt` and `sitemap.xml`.
4. In `404.html`, change the two `/shreyash-space/` paths to `/`.

## Link preview image

`assets/og.png` (1200 × 630) is the picture shown when the link is pasted into LinkedIn, WhatsApp or Slack. Social sites cache it, so to refresh a preview after changes use LinkedIn's [Post Inspector](https://www.linkedin.com/post-inspector/).

## Structure

```
index.html              the whole page (content lives here)
404.html                "page not found" page
robots.txt, sitemap.xml search-engine files
assets/style.css        styling, including responsive and print rules
assets/main.js          copy-email button, photo slot, active nav link
assets/favicon.svg      browser tab icon
assets/og.png           link-preview image
Shreyash Jaiswal Resume.pdf
```
