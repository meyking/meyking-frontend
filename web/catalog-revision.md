# Product catalogue · 2 January 2027

Sanity has published descriptions for 175 products. The site includes 154 products with photography and 21 specification listings without photos. Only the reviewed slugs in `src/catalogue.js` can appear without an image. If a photographer adds an image to one of these records, it moves into the photo grid at the next build. Other records without images stay hidden.

The catalogue uses a category’s own cover when available. Otherwise, it uses an image of a product in that category. Leave minimum orders, production times and service hours unquoted until the owner confirms the figures.

Run `node scripts/check-catalogue.js` after building to check links, headings, search and sharing metadata, product coverage and the contact form. Deploy previews run this automatically. Use Netlify Observability to check views by section, quote starts and successful submissions at `/metrics/page.txt`, `/metrics/quote.txt` and `/metrics/inquiry.txt`. These counts exclude visitors who opt out or disable scripts.
