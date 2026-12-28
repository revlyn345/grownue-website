# Grownue website

18 pages and a "page not found" page, in plain HTML, CSS and JavaScript. There is nothing to install or build.

**To look at it:** open `index.html` in a browser.

## Before you go live

1. **Set your web address.** Replace `https://YOUR-DOMAIN.com` with your own address in every `.html` file, `sitemap.xml` and `robots.txt`.
2. **Connect the demo form.** Put the address that receives requests in `assets/js/config.js`. Until you do, the form shows visitors an error and sends nothing. It sends JSON with `name`, `email`, `managesDealsIn` and `cameFrom`. If that address is on another domain, it must accept requests from your site (CORS).
3. **Add your legal pages.** Replace `[ADD LINKS: About, Contact, Privacy, Terms, Security]` in the footer of every page. Link your privacy policy next to the demo form button too.
4. **Fill in the placeholders** listed at the end of this file.
5. **Check the claims.** Make sure Grownue does what each page and demo shows.

## Industry pages

The 11 industry pages are hidden from search engines for now, but they are still in the menu. When one has a real customer story and an expert has checked its advice:

1. Delete the `noindex` line near the top of that page.
2. Move its line in `sitemap.xml` above the comment.

If you launch without some of them, also remove their links from the menus, the footers and the Home and Industries pages.

## Putting it online

Upload the whole folder to any web host.

- **Netlify or Cloudflare Pages:** upload the folder. No settings needed.
- **Vercel:** upload the folder. `vercel.json` is included.
- **Apache or cPanel:** upload everything, including the hidden `.htaccess` file.
- **Other hosts:** set them up so that `/product` opens `product.html`, because the pages tell search engines to use the short address.

Then submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Where things are

| What | Where |
|---|---|
| Main pages | `index.html`, `product.html`, `solutions.html`, `switch.html`, `pricing.html`, `demo.html` |
| Industry pages | `industries/` (`index.html` is the main one) |
| Shared styles and fonts | `assets/css/site.css`. Other styles sit in the HTML, next to each element. |
| Interactive demos | `assets/js/pages/`, one file for each page |
| Script that runs the demos | `assets/js/grownue.js` |
| Icons and share image | `assets/images/` |

**Changing words:** most text is in the HTML. Text inside an interactive demo comes from that page's file in `assets/js/pages/`. Change it there, and also in the HTML if you find it in an element marked `data-r`. That copy is for search engines and people without JavaScript.

The header and footer are repeated on every page, so change them in every file.

The Outfit and Inter fonts are free to use under the Open Font License. The licences are in `assets/fonts/`.

## Placeholders to fill in

**assets/js/pages/pricing.js**
- `[YEARLY PRICE]`
- `[MONTHLY PRICE]`

**index.html**
- `[CUSTOMER QUOTE WITH A RESULT: such as hours saved each week or deals won]`
- `[NAME, ROLE, COMPANY]`
- `[CONFIRM: supported CRMs]`
- `[CONFIRM: starting price]`

**industries/coaching-institute-crm.html**
- `[CUSTOMER STORY: Coaching institutes. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`
- `[CONFIRM: access by centre or branch]`

**industries/edtech-crm.html**
- `[CUSTOMER STORY: EdTech. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`
- `[CONFIRM: record limits for each plan]`
- `[CONFIRM: supported lead sources, forms and API]`

**industries/financial-services-crm.html**
- `[CUSTOMER STORY: Financial services. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`
- `[CONFIRM: security, data storage and compliance details]`

**industries/healthcare-crm.html**
- `[CUSTOMER STORY: Healthcare. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`
- `[CONFIRM: security, data storage and access details]`

**industries/higher-education-crm.html**
- `[CUSTOMER STORY: Higher education. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`

**industries/insurance-crm.html**
- `[CUSTOMER STORY: Insurance. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`

**industries/it-services-crm.html**
- `[CUSTOMER STORY: IT services. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`

**industries/manufacturing-crm.html**
- `[CUSTOMER STORY: Manufacturing. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`

**industries/marketing-agency-crm.html**
- `[CUSTOMER STORY: Marketing agencies. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`
- `[CONFIRM: access and permission levels]`

**industries/real-estate-crm.html**
- `[CUSTOMER STORY: Real estate. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`

**industries/travel-crm.html**
- `[CUSTOMER STORY: Travel. What was hard before, what changed, one result]`
- `[NAME, ROLE, COMPANY]`
- `[CONFIRM]`

**pricing.html**
- `[YEARLY PRICE]`
- `[CONFIRM: how the price difference is billed]`
- `[CONFIRM: how long data is kept after cancelling]`
- `[CONFIRM: migration cost for each plan]`

**product.html**
- `[CONFIRM: email, calendar, calling, WhatsApp and other integrations]`

**solutions.html**
- `[CONFIRM: mobile app]`

**switch.html**
- `[TIME: first call]`
- `[TIME: import and review]`
- `[TIME: trial period]`
- `[CONFIRM]`
- `[LIST THE CRMS YOU SUPPORT]`
- `[CONFIRM: what is included in each plan]`
- `[CONFIRM: trial length]`
- `[CONFIRM: typical time for a small team, and for a larger one]`
