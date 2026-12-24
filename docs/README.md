# Talha Rizwan — Portfolio

A responsive, single-page portfolio for Talha Rizwan, an AI/ML undergraduate at Abasyn University focused on AI automation, n8n workflows, AI agents, and Python backend development.

## Features

- About, experience and education, certifications, learning, services, projects, skills, resources, testimonial, and contact sections.
- Eleven project cards with cover images or custom inline SVG illustrations, linking to the live site or repository.
- Dark obsidian theme with gold accents, responsive layouts, and scroll reveal effects.
- Mobile navigation that closes with Escape, an outside click, or a selected link.
- Reduced-motion support and copy buttons for resource snippets.
- Static HTML, CSS, and vanilla JavaScript; no build step is required.

## Files

- `index.html` — portfolio content and page metadata
- `styles.css` — theme, responsive layout, and animations
- `script.js` — scroll behavior, mobile navigation, and copy controls
- `assets/profile.jpg` — profile image used on the page
- `robots.txt` and `sitemap.xml` — crawler instructions and the public page URL

The page links to `Talha_Rizwan_CV.pdf`, but that file is not present in this checkout. Add it to this folder before deployment if the CV download links should work.

## Run locally

Open `index.html` directly in a browser, or start a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`. Google Fonts needs an internet connection; system fonts are used if it is unavailable.

## Deployment and SEO

The repository is `talharizwan166-code/My_portolio_web`. If GitHub Pages publishes this `docs/` folder, the expected site URL is:

`https://talharizwan166-code.github.io/My_portolio_web/`

The sitemap lists the single public page. The portfolio sections are anchors within that page, so they do not need separate sitemap entries. If the published site URL changes, update the URL in both `robots.txt` and `sitemap.xml`.

## Contact

- GitHub: [talharizwan166-code](https://github.com/talharizwan166-code)
- LinkedIn: [Talha Rizwan](https://www.linkedin.com/in/talha-rizwan-61a114238)
- Email: [talharizwan166@gmail.com](mailto:talharizwan166@gmail.com)
- WhatsApp: [+92 320 9320703](https://wa.me/923209320703)
