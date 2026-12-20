# Bloomcap Nutrition website

Five pages: `index.html` (Home), `services.html`, `about.html`, `products.html`, `contact.html`, plus `404.html`.
Shared look: `css/site.css`. No build step: edit the HTML and it's done.

Preview on your computer: open Terminal in this folder, run `python3 -m http.server 3141`, then visit http://localhost:3141.

## Still to fill in

Anything highlighted yellow on the pages is a blank. Search every `.html` file for these and replace them:

- Name and email are filled in
- Phone is filled in: (720) 339-1381

- Prices `[PRICE]`, `[NUMBER]`, `[LENGTH]`, hours, insurance and virtual/in-person answers
- Your story on About and the home page
- Client quotes: real ones only, with each client's permission

After replacing a blank, remove its `<span class="fill">…</span>` wrapper so the yellow highlight goes away.

## Photos needed

Replace the green and peach boxes labelled "Photo: …" with real photos, saved in `img/`:
1. You in a bright kitchen (home page, top)
2. You outdoors in Colorado (home page, about section)
3. A close, warm portrait (About page)

## Booking form

The forms post to Formspree (free plan). Create a form at formspree.io, then replace
`https://formspree.io/f/YOUR_FORM_ID` in `index.html` and `contact.html` with your form's address.
Or swap the form for a Calendly or Practice Better booking link.

## Colorado rules (C.R.S. 6-1-724)

- The footer disclosure is on every page. Keep it.
- Before the first session, each client must receive and sign a written disclosure with: your name and
  contact details, that you're not licensed, certified or registered by the state as a health-care
  professional, the nature of your services, your training (NTM, Nutrition Therapy Institute), a statement
  that they should discuss recommendations with their physician, and whether you carry liability insurance.
  Keep the signed copy at least two years.
- Never use "dietitian," "licensed," or medical titles. Don't diagnose disease or suggest stopping a
  prescribed treatment.

## Going live

Same setup as strategicairportsolutions.com: a GitHub repo published with GitHub Pages, plus a domain from
Namecheap. Once you pick a domain, add a `CNAME` file and a `sitemap.xml`, and update `robots.txt`.

## Photo credits

- `img/food-plate.jpg`: free Unsplash photo, https://unsplash.com/photos/KPDbRyFOTnE (Unsplash License)
