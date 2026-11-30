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
| Images, logo, hero video | `img/` |
| Full-size master logo (for print etc.) | `img/pride-dodgeball-logo.png` |
| Font (Nunito, SIL Open Font Licence) | `fonts/` |

## When sessions restart

The homepage says the club is on a break. To take that down, search `index.html` for `HIATUS`
and follow the note at each spot, then delete the `.status` and `.step-status` rules in `css/site.css`.
This is also a good time to add the day and time of sessions to the "1. Dodge" section.

## Newsletter signups

The signup form on the homepage posts to the Pride Dodgeball audience in Mailchimp,
so new subscribers appear there just as before. Mailchimp opens in a new tab to confirm the signup.
The form's `action` URL in `index.html` holds the audience IDs; only change it if the Mailchimp audience changes.

## Previewing locally

Links on the site start with `/`, so open it through a local server rather than double-clicking the files:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Link previews

`img/social-card.png` is the picture shown when the site is shared on WhatsApp, Instagram, Facebook and so on.
If you change it, keep it 1200 × 630 pixels.
