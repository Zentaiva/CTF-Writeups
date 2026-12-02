# s4nch0 — blog

Personal blog of **s4nch0** — 17-year-old cybersecurity researcher and 3rd-year college student in Information Security.

Live pages are plain HTML/CSS/JS and can be served directly with GitHub Pages.

## Structure

```
index.html            home: bio, latest posts, categories
assets/site.css       shared design system
assets/site.js        renders posts, filters and category cards
assets/posts.js       blog content (categories + posts)
assets/favicon.svg
ctf-writeups/         category page + existing write-ups
others/               category page
offensive/            category page
defensive/            category page
```

## Categories

| Category      | Folder          |
| ------------- | --------------- |
| `Others`      | `others/`       |
| `CTF-Writeup` | `ctf-writeups/` |
| `Offensive`   | `offensive/`    |
| `Defensive`   | `defensive/`    |

## Adding a post

1. Create a folder for the post inside the matching category folder, e.g.
   `ctf-writeups/my-new-writeup/index.html`.
2. Add an entry to `assets/posts.js`:

```js
{
  title: 'My new write-up',
  href: 'ctf-writeups/My-New-Writeup/',
  category: 'ctf-writeup',        // others | ctf-writeup | offensive | defensive
  date: '2026-05-01',
  summary: 'One line that explains what the post is about.',
  tags: ['web', 'medium'],
  event: 'CTF name',              // optional
  read: '6 min',                  // optional
  points: '100 pts'               // optional
}
```

3. The post appears automatically on the home feed and on its category page.

The `href` is relative to the site root (the repository root).
