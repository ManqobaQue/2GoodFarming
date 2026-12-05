# 2GoodFarming

Static website for 2GOOD Farming and Agriculture, Ladysmith, KwaZulu-Natal.

Live: https://manqobaque.github.io/2GoodFarming/

## Files

- `index.html`, `gallery.html`, `contact.html`: the three pages
- `site.css`: all styles
- `site.js`: mobile menu, section highlighting, contact form
- `landscape.svg`: the illustrated farmland used in the page headers

## Preview locally

Open `index.html` in a browser, or run `npx serve .` and visit the printed address.

## Contact form

The form works in two ways, set at the top of the contact section in `site.js`:

- `web3formsAccessKey` empty: pressing the button opens the visitor's email app with the
  message ready, addressed to `companyContactEmail`.
- `web3formsAccessKey` set: messages are sent straight to the company inbox, with no
  email app needed. Get a free key at https://web3forms.com by entering the company email;
  the key arrives by email. Paste it between the quotes.

## Link previews

`images/social-card.jpg` (1200x630) is the image WhatsApp, Facebook and others show when
the site is shared. The pages point to it at the live GitHub Pages address, so previews
only work once the site is pushed.
