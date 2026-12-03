# Photo credits

All photos on the site are **representative stock photos** from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) (free for commercial use, no permission or attribution required; credited here anyway). Each was downloaded through its free download link (Unsplash+ photos refuse that link, so none are used).

They are **not photos of Bell Pepper's dishes or premises**: they show peppers and fresh produce in the logo's red and yellow, and no restaurant interior. Replace them with the restaurant's own photos whenever available (dish photos in Admin → Menu items; gallery in Admin → Gallery; section photos in `src/content/brand.ts`).

How they were made: full-resolution originals (all 3840 px wide or more, so nothing was upscaled) saved as WebP at 3840 px on the long edge, quality 88, by `scripts/assets/stock-images.mjs`, which also builds `public/og-image.jpg` from the hero photo and the logo.

| File (`public/images/site/`) | Photo | Photographer | Source |
|---|---|---|---|
| `hero-home.webp, hero-home-rtl.webp (mirrored)` | Red peppers in a shaft of light on black | David Clode | https://unsplash.com/photos/fEXzwRXKNBk |
| `peppers-red-yellow.webp` | Red and yellow bell peppers | David Rotimi | https://unsplash.com/photos/R5W3jVYGDLk |
| `peppers-fire.webp` | Fire roasting eggplant and chili pepper | Anton Darius | https://unsplash.com/photos/pqoNaY73NAY |
| `chopping-board.webp` | A person cutting up vegetables on a cutting board | Or Hakim | https://unsplash.com/photos/S2Eql9vHN3o |
| `chillies-grill.webp` | Red chili peppers grilling with salt and steam | Jason Leung | https://unsplash.com/photos/rFt-SHwaXeA |
| `peppers-grill.webp` | Peppers on the grill | John Cameron | https://unsplash.com/photos/BKkeurJTEHo |
| `peppers-red.webp` | Red and green bell peppers | Vitolda Klein | https://unsplash.com/photos/OVBiRdLWFJM |
| `peppers-basket.webp` | Red and yellow bell peppers in a brown woven basket | Rens D | https://unsplash.com/photos/hosG6-qjRak |
| `peppers-market.webp` | Bunch of yellow and red bell peppers | Gabriel Ghnassia | https://unsplash.com/photos/vYMRkFYQq-M |
| `vegetables.webp` | A pile of vegetables on a table | Collab Media | https://unsplash.com/photos/lzyaeNQ9wU4 |
| `kitchen-flame.webp` | A large pot on a stove with flames | Max Griss | https://unsplash.com/photos/TwGTnEwSawI |
| `pepper-single.webp` | A red bell pepper against a dark background | Julia Vivcharyk | https://unsplash.com/photos/sMdE018Awyw |
| `peppers-black.webp` | Five red bell peppers on black textile | Nik | https://unsplash.com/photos/axV34gDr07U |

The logo files in `public/brand/` and the app icons are made from the restaurant's own logo (`docs/brand/logo-original.jpeg`) by `scripts/assets/logo.mjs`, without redrawing.
