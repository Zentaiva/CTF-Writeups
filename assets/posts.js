// ─────────────────────────────────────────────────────────────
// Blog content
//
// Add a new post by appending an object to `posts`.
// `href` is the path to the post folder, relative to the site root.
// Categories must match one of the keys in `categories`.
// ─────────────────────────────────────────────────────────────
window.SITE = {
  categories: [
    {
      key: 'others',
      label: 'Others',
      slug: 'others/',
      description: 'Notes, ideas, research logs and everything that does not fit in a box.'
    },
    {
      key: 'ctf-writeup',
      label: 'CTF-Writeup',
      slug: 'ctf-writeups/',
      description: 'Challenge walkthroughs, competition notes and the lessons behind every flag.'
    },
    {
      key: 'offensive',
      label: 'Offensive',
      slug: 'offensive/',
      description: 'Recon, exploitation, red teaming and the tooling that makes it happen.'
    },
    {
      key: 'defensive',
      label: 'Defensive',
      slug: 'defensive/',
      description: 'Detection, hardening, blue teaming and building systems that resist attack.'
    }
  ],

  posts: [
    {
      title: 'BrOWSER BOSS FIGHT',
      href: 'ctf-writeups/Web-Browser-Boss-Fight/',
      category: 'ctf-writeup',
      date: '2026-04-19',
      summary: 'Client-side JS bypass → password leaked in a Server response header → cookie manipulation (hasAxe=false → true).',
      tags: ['web', 'easy'],
      event: 'UMass CTF 2026',
      read: '5 min',
      points: '100 pts'
    },
    {
      title: 'Brick by Brick',
      href: 'ctf-writeups/Web-Brick-By-Brick/',
      category: 'ctf-writeup',
      date: '2026-04-19',
      summary: 'robots.txt recon → LFI via an unvalidated ?file= parameter → default credentials on the admin panel.',
      tags: ['web', 'easy'],
      event: 'UMass CTF 2026',
      read: '6 min',
      points: '100 pts'
    }
  ]
};
