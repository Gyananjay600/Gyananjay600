# Profile artwork

Run `node scripts/build-assets.mjs` with Node.js 22 or newer. It reads the local images, fonts and GitHub snapshot and regenerates the SVGs without installing packages or using the network. Edit the project and job lists in that file and keep the corresponding alt text in the root README in sync.

Run `node scripts/refresh-stats.mjs` with an authenticated GitHub CLI before rebuilding to refresh the snapshot. The daily workflow runs both commands and commits just the snapshot and overview graphics. The separate snake animation still publishes to the existing `profile-art` branch.

GitHub supplies the calendar and yearly commit count. Repository and star counts cover public repositories owned by the account, excluding forks. The language chart divides each selected language’s byte count by the combined total for Java, JavaScript and Python in those repositories. Percentages are rounded independently.

## Source assets

- Both banner PNGs use the existing transparent portrait. Keep replacement layers the same size and alignment. The SVG handles the seven-second fade, lettering and background.
- The screenshots and favicons come from [StowRelay](https://stowrelay.vercel.app/) and [WinDrop](https://win-drop-jmi9.vercel.app/). Use a 16∶10 browser viewport when refreshing the PNGs.
- The employer marks come from [PractoMind](https://practomind.com/wp-content/uploads/2025/12/cropped-PM-Circle-192x192.png), [Qlith](https://qlith.com/react/ShortLogo.png), [TechnoHacks](https://technohacks.co.in/wp-content/uploads/2024/08/cropped-png-transperant-Copy-192x192.png) and the right side of the [CTTC header](https://www.cttc.gov.in/images/logo.png).
- The portfolio mark is the [site favicon](https://www.gyananjaysahoo.site/assets/images/favicon.svg). The social and technology marks use [SVG Logos](https://github.com/gilbarbara/logos). The reflective stack is a standalone PNG. The badges are local copies of [Shields.io](https://shields.io/) flat-square badges with Simple Icons.
- DM Sans and Allura are bundled through [Fontsource](https://fontsource.org/) with their SIL Open Font Licenses in `assets/fonts`.

