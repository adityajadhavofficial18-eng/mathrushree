# Mathrushree Beauty Parlour

[Open the live website](https://mathrushree-beauty-parlour-nirmal.leafygull128.chatgpt.site/)

Use the link above to visit the website or share it with customers. It opens directly on a phone or computer.

A four-page website for Mathrushree Beauty Parlour in Nirmal, Telangana. Visitors can explore beauty services, view the photo gallery, and enquire about an appointment through WhatsApp.

## Optional local preview on a Mac

1. In this repository, choose **Code → Download ZIP** and extract the ZIP in Downloads.
2. Open Terminal and run the commands below. If you extracted the ZIP elsewhere, use that folder in the first command.

   ```sh
   cd ~/Downloads/mathrushree-main && python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
   ```

3. When Terminal shows `Serving HTTP`, leave that window open and enter `http://127.0.0.1:8000/` in Chrome. Press Control+C in Terminal when you are finished.

`localhost:8000` points to your own computer. If Chrome says the connection was refused, check that the server command is still running. The public website link above works independently of your Mac.

## Edit the website

Edit page content and business details in `build.mjs`. Photography credits are in `photographs.mjs`. Styles, browser interactions, fonts, and images are in `dist/assets/`.

After changing page content or photo credits, regenerate the HTML from the repository root.

```sh
node build.mjs
```

The deployable site is in `dist/`. Serve its contents at the root of a static website. Font licenses are included alongside the font files, and the photo viewer links to each original photograph.
