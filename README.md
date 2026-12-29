# ManueScript Publishing & Consulting — Website

This is the complete static website prepared for GitHub Pages. It includes the original ManueScript logo and the four supplied book covers.

## Files and folders

- `index.html` — complete website
- `styles.css` — layout, colours, responsive desktop and mobile styling
- `script.js` — mobile navigation, footer year and email enquiry form
- `assets/manuescript-logo.png` — supplied original logo, retaining transparency
- `assets/covers/` — the four supplied book cover images
- `README.md` — these publishing instructions

## Publish on GitHub Pages

1. Sign in to GitHub and open your public repository named `manuescript-website` (or create it).
2. Open the repository's **Add file → Upload files** page.
3. Extract this ZIP on your computer.
4. Open the extracted `manuescript-website` folder and select **all the items inside it**: `index.html`, `styles.css`, `script.js`, `README.md` and the `assets` folder.
5. Drag those items into GitHub's upload area. The `index.html` file must be at the repository's root, not inside another nested folder.
6. Enter a commit message such as `Publish ManueScript website` and click **Commit changes**.
7. In the repository, open **Settings → Pages**.
8. Under **Build and deployment**, select **Deploy from a branch**.
9. Select branch `main` and folder `/ (root)`, then click **Save**.
10. Return to **Settings → Pages**. GitHub will show the published website address, usually `https://YOUR-USERNAME.github.io/manuescript-website/`.

It may take a few minutes for the first deployment to appear. Once published, check the site on both a phone and a computer.

## Website content included

- Home, About, Services, Our Books, For Authors and Contact sections
- Published catalogue: *Mutsinda Ndi Khwine* and *The Voice of an African Mind*
- Pre-orders: *Buluvhutsi Pfamoni* (release date shown as 3 January 2027) and *Hindsight* (release date shown as 12 January 2027)
- WhatsApp order/pre-order links for 065 649 7629
- Email contact: manuescript.pc@gmail.com
- Responsive navigation and layout

## Important notes

- The website uses the book details and release dates supplied in the uploaded ManueScript catalogue.
- The contact form prepares an email in the visitor's own email application. It does not store enquiries on a server. A hosted form service can be added later if you need online submissions without the visitor's email application.
- Google Fonts are loaded from Google Fonts when visitors have an internet connection. System serif/sans-serif fallbacks are included.
- No custom domain is configured yet. When you purchase one, connect it through **Settings → Pages → Custom domain** and configure the DNS records at your domain registrar.

## Updating the site later

Edit `index.html` for text and catalogue changes. Replace an image in `assets/covers/` while keeping its filename to update the corresponding book cover. Upload the changed files to the same repository and commit the update; GitHub Pages will publish the changes automatically.
