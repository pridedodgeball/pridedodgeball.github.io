# Pride Dodgeball website

The site at <https://pridedodgeball.github.io>, served straight from this repo by GitHub Pages.
It's plain HTML and CSS with no build step: edit a file, push to `main`, and the site updates a minute later.

## Where things live

| What | File |
| --- | --- |
| Homepage text | `index.html` |
| Rules page | `rules/index.html` |
| "Page not found" page | `404.html` |
| Colours, fonts, layout | `css/site.css` (brand colours are at the top) |
| Hero video play/pause | `js/site.js` |
| Photos, hero video, logo images | `img/` |
| Fonts (Anton and Barlow, SIL Open Font Licence) | `fonts/` |

## The brand

The idea is a dodgeball court drawn in Pride colours: court blue, white court lines,
and a ball flying with a rainbow trail.

- **Colours:** court blue `#1f45e0`, navy `#0d1033`, yellow `#ffd93b` for buttons,
  plus a rainbow tuned to stay bright on blue. All are defined at the top of `css/site.css`.
- **Type:** Anton for big headlines, Barlow Condensed for labels and buttons, Barlow for body text.
- **Logo files:**
  - `favicon.svg`: the mark on a blue tile (also the browser tab icon)
  - `img/crest.png`: the round club crest
  - `img/social-avatar.png`: the crest on navy, 1080 × 1080, ready to use as a profile picture on Instagram, Facebook and X
  - `img/logo-stacked.png`: the mark above "PRIDE DODGEBALL"
  - `img/social-card.png`: the picture shown when the site is shared on WhatsApp, Facebook and so on (keep it 1200 × 630 if you replace it)
  - `img/banner-x.png`: the X header, 1500 × 500 (text kept clear of the profile picture in the bottom-left corner)
  - `img/banner-facebook.png`: the Facebook cover, 1640 × 624 (text kept inside the area phones show)
- **Social posts:**
  - `social/2027-return-portrait.png` and `social/2027-return-landscape.png`: "Back in 2027" posts
    asking people to sign up to the newsletter, 1080 × 1350 for Instagram and 1600 × 900 for X and Facebook

## When sessions restart

The homepage says the club is on a break. To take that down, search `index.html` for `HIATUS`
and follow the note at each spot. This is also a good time to add the day and time of sessions
to the "Dodge" card.

## Newsletter signups

The signup form on the homepage posts to the Pride Dodgeball audience in Mailchimp,
so new subscribers appear there. Mailchimp opens in a new tab to confirm the signup.
The form's `action` URL in `index.html` holds the audience IDs; only change it if the Mailchimp audience changes.

## Previewing locally

Links on the site start with `/`, so open it through a local server rather than double-clicking the files:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.
