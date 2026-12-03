# Photo credits

All photos on the site are **representative stock photos** from [Pexels](https://www.pexels.com), used under the [Pexels License](https://www.pexels.com/license/) (free for commercial use, no attribution required; listed here anyway). Each was downloaded as the full-size original from `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg`.

They show **dishes that are on Bell Pepper's menu board**, but they are **not photos of Bell Pepper's own food or premises**. A dish only has a photo where the photo really shows that dish; the others show a placeholder. Replace them with the restaurant's own photos whenever available (dish photos in Admin → Menu items; gallery in Admin → Gallery; section photos in `src/content/brand.ts`).

How they were made: `node scripts/assets/stock-images.mjs <originals-dir>` saves section photos as WebP (up to 3840 px, quality 86) in `public/images/site/`, dish photos (up to 1600 px, quality 82) in `public/images/menu/`, and builds `public/og-image.jpg` from the hero photo and the logo. Then `python3 scripts/menu/build-menu.py` links each dish photo in `prisma/seed-data/menu.json`.

## Section photos (`public/images/site/`)

| File | Photo | Source |
|---|---|---|
| `hero-home.webp` (mirrored), `hero-home-rtl.webp` | mutton biryani and a cup of curry on black (mirrored for English, below) | https://www.pexels.com/photo/28674660/ |
| `porotta-chicken.webp` | porotta with chicken curry and onions | https://www.pexels.com/photo/10810650/ |
| `band-biryani.webp` | biryani on a plate with lemon | https://www.pexels.com/photo/9738983/ |
| `kitchen-frying.webp` | street cook frying banana fritters in a kadai | https://www.pexels.com/photo/37805340/ |
| `kitchen-porotta.webp` | a stack of porottas | https://www.pexels.com/photo/39833402/ |
| `kitchen-fish.webp` | fish frying in an iron kadai | https://www.pexels.com/photo/37316378/ |
| `banana-leaf-meal.webp` | South Indian meal on a banana leaf | https://www.pexels.com/photo/14132112/ |
| `south-indian-breakfast.webp` | dosa, idli, chutneys, sambar on banana leaves | https://www.pexels.com/photo/35539315/ |
| `kerala-thali.webp` | rice, prawn curry, chicken, vegetables on a steel plate | https://www.pexels.com/photo/9557675/ |
| `kerala-sadya.webp` | Kerala meal on a banana leaf | https://www.pexels.com/photo/5410418/ |
| `noodles-dark.webp` | vegetable noodles on black | https://www.pexels.com/photo/2764905/ |
| `appam-breakfast.webp` | appam, egg curry and chutney on a banana leaf | https://www.pexels.com/photo/9557674/ |
| `biryani-pot.webp` | biryani in a clay pot | https://www.pexels.com/photo/7394819/ |
| `ghee-rice.webp` | rice with cashews in a clay pot | https://www.pexels.com/photo/34159107/ |
| `fish-masala.webp` | Kerala-style masala fried fish | https://www.pexels.com/photo/36058197/ |
| `fish-fry.webp` | fried fish slices with lemon and chilli | https://www.pexels.com/photo/35267272/ |
| `appam-plate.webp` | appams on a terracotta plate | https://www.pexels.com/photo/39851682/ |
| `chicken-curry-idli.webp` | chicken curry with cashews and idli on a banana leaf | https://www.pexels.com/photo/10810653/ |
| `mutton-curry-pot.webp` | mutton curry in a pot | https://www.pexels.com/photo/9609849/ |
| `biryani-papad.webp` | biryani with papad | https://www.pexels.com/photo/35539325/ |
| `kerala-breakfast.webp` | appam, kadala curry, eggs and banana on a banana leaf | https://www.pexels.com/photo/13220317/ |
| `idli-vada.webp` | idli, vada, sambar and coffee on a banana leaf | https://www.pexels.com/photo/14831540/ |

## Dish photos (`public/images/menu/`)

| Dish (file) | Source |
|---|---|
| `tea.webp` | https://www.pexels.com/photo/37186989/ |
| `coffee.webp` | https://www.pexels.com/photo/16128085/ |
| `porotta.webp` | https://www.pexels.com/photo/39833402/ |
| `appam.webp` | https://www.pexels.com/photo/39851682/ |
| `idli.webp` | https://www.pexels.com/photo/31199041/ |
| `dosa.webp` | https://www.pexels.com/photo/20422138/ |
| `masala-dosa.webp` | https://www.pexels.com/photo/12392915/ |
| `ghee-roast.webp` | https://www.pexels.com/photo/20422121/ |
| `poori-set.webp` | https://www.pexels.com/photo/31150256/ |
| `chappathi.webp` | https://www.pexels.com/photo/5589943/ |
| `puttu.webp` | https://www.pexels.com/photo/17104944/ |
| `egg-curry.webp` | https://www.pexels.com/photo/40247278/ |
| `egg-roast.webp` | https://www.pexels.com/photo/35267285/ |
| `chana.webp` | https://www.pexels.com/photo/9287035/ |
| `fish-curry.webp` | https://www.pexels.com/photo/35532834/ |
| `fish-curry-seafood.webp` | https://www.pexels.com/photo/35532834/ |
| `meals.webp` | https://www.pexels.com/photo/5410418/ |
| `ghee-rice.webp` | https://www.pexels.com/photo/34159107/ |
| `chicken-biriyani.webp` | https://www.pexels.com/photo/7394819/ |
| `beef-biriyani.webp` | https://www.pexels.com/photo/5410401/ |
| `mutton-biriyani.webp` | https://www.pexels.com/photo/28674660/ |
| `chicken-masala.webp` | https://www.pexels.com/photo/35629938/ |
| `chicken-kuruma.webp` | https://www.pexels.com/photo/38400477/ |
| `chicken-roast.webp` | https://www.pexels.com/photo/29684985/ |
| `butter-chicken.webp` | https://www.pexels.com/photo/37295815/ |
| `chicken-chilly.webp` | https://www.pexels.com/photo/28674534/ |
| `chicken-manjoori.webp` | https://www.pexels.com/photo/35071815/ |
| `beef-curry.webp` | https://www.pexels.com/photo/9392998/ |
| `mutton-masala.webp` | https://www.pexels.com/photo/9609846/ |
| `mutton-curry.webp` | https://www.pexels.com/photo/29684989/ |
| `fish-fry.webp` | https://www.pexels.com/photo/35267272/ |
| `fish-masala.webp` | https://www.pexels.com/photo/36058197/ |
| `squid-masala.webp` | https://www.pexels.com/photo/33516245/ |
| `prawn-masala.webp` | https://www.pexels.com/photo/9609841/ |
| `chana-masala.webp` | https://www.pexels.com/photo/9287032/ |
| `paneer-butter-masala.webp` | https://www.pexels.com/photo/12737805/ |
| `gopi-chilly.webp` | https://www.pexels.com/photo/35071828/ |
| `fried-rice-veg.webp` | https://www.pexels.com/photo/3926124/ |
| `fried-rice-chicken.webp` | https://www.pexels.com/photo/19792090/ |
| `fried-rice-egg.webp` | https://www.pexels.com/photo/30392941/ |
| `noodles-veg.webp` | https://www.pexels.com/photo/3926135/ |
| `noodles-chicken.webp` | https://www.pexels.com/photo/34170982/ |
| `noodles-mix.webp` | https://www.pexels.com/photo/34170981/ |
| `kothu-porotta-chicken.webp` | https://www.pexels.com/photo/35071814/ |
| `shuk-shuka-jubin.webp` | https://www.pexels.com/photo/35672959/ |
| `banana-fry.webp` | https://www.pexels.com/photo/5410407/ |
| `vada.webp` | https://www.pexels.com/photo/37421009/ |

The logo files in `public/brand/` and the app icons are made from the restaurant's own logo (`docs/brand/logo-original.jpeg`) by `scripts/assets/logo.mjs`, without redrawing.
