# Liam White Music: website

A fast, hand-built static site for Liam White & His Little Big Band, made for GitHub Pages.
No build step, no framework: plain HTML, CSS and a little JavaScript.

```
index.html        Home: shows, band builder, gigs, videos, Bublé & Diamond, about, gallery, bookings
weddings.html     The wedding day timeline, venues, wedding gallery
diary.html        Full gig diary, grouped by month
404.html          "Wrong note" page
css/site.css      All styling
js/content.js     ← THE FILE TO EDIT: gigs, videos, reviews, contact details
js/site.js        Behaviour (gig list, band builder, video player, lightbox, enquiry form)
assets/           Favicon (and photos, once localised)
tools/            One-off helper scripts
```

## Everyday editing (no coding needed)

Everything that changes often lives in **`js/content.js`**. Edit it directly on github.com
(open the file, click the pencil, change it, "Commit changes"). The site updates in about a minute.

- **Add a gig:** copy a line in `GIGS` and change it. Dates are `YYYY-MM-DD`.
  Past gigs hide themselves automatically. Add `featured: true` plus a `tickets:` link to put a
  ticketed show in the spotlight on the home page and in the hero.
- **Add a video:** add the YouTube ID (the bit after `watch?v=`) to `VIDEOS`. The first one is shown big.
- **Add reviews:** paste quotes into `TESTIMONIALS`. The "Kind words" sections stay hidden until
  there's at least one.
- **Get enquiries by email:** create a free form at [formspree.io](https://formspree.io), then paste
  its URL into `formEndpoint`. Until then the form opens the visitor's email app, already filled in.

## Publishing on GitHub Pages

1. Create a GitHub repository (e.g. `liamwhitemusic`) and upload these files to it.
2. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
3. The site appears at `https://<username>.github.io/<repo>/` within a minute or two.

### Custom domain (recommended)

A domain like `liamwhitemusic.co.uk` looks far more professional than a wixsite or github.io address
and is what Google will rank.

1. Buy the domain (any registrar, typically under £15/year).
2. In **Settings → Pages → Custom domain**, enter it. GitHub adds a `CNAME` file for you.
3. At the registrar, point the domain at GitHub: four `A` records for the bare domain
   (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`)
   and a `CNAME` record for `www` → `<username>.github.io`.
4. Tick **Enforce HTTPS** once it's available.

The 404 page uses root-relative links (`/`), which work on a custom domain.

## Moving photos off Wix

The photos currently load from Wix's image servers, so they'll vanish if the Wix site is deleted.
Run this once to copy them into `assets/img/` and rewrite the links:

```
node tools/localise-images.mjs
```

## Previewing locally

```
node .claude/serve.js 8080
```

then open http://localhost:8080.

## After launch

- Add the site to [Google Search Console](https://search.google.com/search-console) and
  [Google Business Profile](https://business.google.com) (as an entertainer/wedding band).
  That's how "wedding singer New Forest" searches find Liam.
- Update the Facebook, Instagram and YouTube bios to the new address.
- Ask happy couples and venues for a review, then add them to `TESTIMONIALS`.
