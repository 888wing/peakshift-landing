# PeakShift: Overdrive - Landing Page

Official landing page for PeakShift: Overdrive, a roguelike solitaire game with synthwave aesthetics.

## Development

### Local Preview
```bash
npx wrangler pages dev .
```

### Deploy
```bash
npx wrangler pages deploy . --project-name=peakshift
```

## Structure

```
├── index.html          # Main landing page
├── privacy.html        # Privacy policy
├── terms.html          # Terms of service
├── css/                # Stylesheets
├── js/                 # JavaScript effects
├── assets/             # Images and badges
└── _worker.js          # Cloudflare Workers script
```

## Deployment

This site is deployed on Cloudflare Pages via GitHub integration.
