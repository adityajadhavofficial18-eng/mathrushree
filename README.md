# Mathrushree Beauty Parlour

[Open the live website](https://mathrushree-beauty-parlour-nirmal.leafygull128.chatgpt.site/)

A four-page website for Mathrushree Beauty Parlour in Nirmal, Telangana. Visitors can explore beauty services, view the photo gallery, and enquire about an appointment through WhatsApp.

## Run locally

From the repository root, run the following command and open http://localhost:8000 in your browser.

```sh
python3 -m http.server 8000 --directory dist
```

## Edit the website

Edit page content and business details in `build.mjs`. Photography credits are in `photographs.mjs`. Styles, browser interactions, fonts, and images are in `dist/assets/`.

After changing page content or photo credits, regenerate the HTML from the repository root.

```sh
node build.mjs
```

The deployable site is in `dist/`. Serve its contents at the root of a static website. Font licenses are included alongside the font files, and the photo viewer links to each original photograph.
