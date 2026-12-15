# Versalo landing page

One-page landing page for Versalo, a fictional product that translates Shopify stores into 30 languages. Built with Astro and plain CSS.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the build
```

## Deploy

The site is fully static, so Vercel needs no adapter. Import the repository and keep the detected Astro settings.

The canonical link and the Open Graph URLs use the Vercel production domain at build time. To use another domain or host, set `SITE_URL` (for example `https://example.com`) and rebuild.

## Signup form

`src/components/SignupForm.astro` validates the form in the browser, shows the success message and runs:

```js
window.dataLayer.push({event: "generate_lead", plan: "starter"})
```

There is no backend, so names and emails are not sent or stored.

## Font

Archivo, subset to Latin characters, under the SIL Open Font License (`public/fonts/OFL.txt`).
