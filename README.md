# Makhonjwa Services (v9)
Run: `npm install` then `npm start` (needs Node.js 18 or newer).
Publish: upload the contents of `dist` to the ROOT of your domain (not a sub-folder), with HTTPS on.

## Do this before launch
1. Submit one test form, then click the activation link FormSubmit emails to makhonjwaser@gmail.com. Submit a second test with a photo and check it arrives.
2. In `content/data.mjs` add your social links, website address and prices, then rebuild.
3. Check the banking details on a checkout page against your bank statement.
4. Have the Privacy, Terms and Refund pages checked (text is in `build-pages.mjs`).

## Editing
Wording, FAQs, packages, prices: `content/data.mjs`. The `index.html` files are generated.
Service photos: `public/photos/<service>.jpg`. Project gallery: put photos in `public/projects/`.
