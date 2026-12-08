# Mokoko! Community Wiki

A small static documentation site for the **Mokoko! Community** Minecraft server.

## Structure

```
assets/        shared CSS, JS, logo, icons
logo.gif/png   optional root-level site logo
getting-started/
gameplay/
fishing/
tycoon/
community/
rankup/        rankup ladder, costs and milestone rewards
index.html     welcome page (served at /)
_redirects     Legacy welcome URL redirects
sw.js          service worker (offline cache)
```

The welcome content lives at `/` (`index.html`). The old
`/getting-started/welcome.html` URL redirects to the root, so the main page URL
stays `https://playmokoko.pages.dev/`.
Other pages use extensionless URLs, such as `/getting-started/rules`, through
Cloudflare Pages' built-in clean URLs. No custom per-page rewrite rules are
needed. The old `/getting-started/welcome` path redirects to the homepage.

Every content page loads `assets/style.css`, the shared topbar/sidebar from
`assets/shell.js`, and the shared behaviour from `assets/app.js`.

## Design and theme

The sidebar theme selector offers the original warm holiday-night palette and a
frosty blue-and-ice palette. The selection is saved in the browser and shared
across pages. Both themes keep the frosted-glass panels. The
shared snowflake mark lives in
`assets/brand-mark.svg` and is used by the navigation, homepage,
browser tabs and installable app icons.

To use a custom site logo, put an animated GIF named `logo.gif` in the
repository root. It appears in the homepage and sidebar branding, including
the mobile navigation drawer. A transparent PNG named `logo.png` is also
supported as a fallback. A 512 × 128 px landscape image is recommended (it is
displayed at up to 180 × 48 px); the built-in Mokoko branding is used
automatically when both files are absent.

Falling snow has been removed. The homepage pairs a floating glass navigation
bar and full-width glowing string lights, ending at their raised points, with
an open two-column welcome hero and the pixel-art holiday tree from the ranks
wiki design. Content pages share that tree and a matching branded intro while
keeping their own section label, title and description.

On the welcome page, typing `mokoko` shows a message; `penguin` or `santa`
summons one of two custom winter friends.
The homepage's “Mokoko!” heading uses a smoothly blended gold-to-pine gradient.
The welcome and joining pages show live Java server availability and player
count, plus copy buttons for the Java address and Bedrock port. Status is polled
once per minute and reports unavailable separately from offline.

The site also uses progressive motion: a short cross-document View Transition
between internal pages, scroll reveals and card hover effects. Browsers without
View Transition support use normal navigation without a scripted fade or delay.
Reveals reset once they leave the bottom of the viewport while scrolling up, so
the same section fades in again on the next pass. Everything respects
`prefers-reduced-motion`; decorative animations also pause while the tab is
hidden. `MOKOKO_WIKI.revealAll()` reveals any content still waiting below the
fold.

The topbar and sidebar labels live in `assets/shell.js`. Events and FAQ are
currently marked **Soon** in the sidebar and link to dedicated coming-soon
pages.
