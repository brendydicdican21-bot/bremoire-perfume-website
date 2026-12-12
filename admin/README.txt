MY WEBSYSTEM FINAL PROJECT 1 — BRÉMOIRE
Personal E-Commerce Website | Web Systems and Technologies

PROJECT CONTENTS
- index.html — semantic website structure, product search/filter, cart, checkout and demo login.
- style.css — responsive desktop, tablet and mobile styling.
- script.js — product catalog, search/filter, demo sign-in, cart, stock, calculations, validation and demo checkout.
-  — product and hero images.
-  — BRÉMOIRE hero video.

HOW TO RUN
1. Extract MY_WEBSYSTEM_FINAL_PROJECT1.zip.
2. Open the MY_WEBSYSTEM_FINAL_PROJECT1 folder.
3. Keep index.html, style.css, script.js,  and  together.
4. Double-click index.html to open it in a modern browser.
5. For the live presentation, test the site before presenting and make sure the browser allows local video playback.

FEATURES TO DEMONSTRATE
1. Product catalog: eight perfume products with images, prices, descriptions and stock availability.
2. Search: type a perfume name or a fragrance note in the search box.
3. Filter: select a fragrance category; Clear resets both controls.
4. Cart: add an available product, increase/decrease quantity and remove an item.
5. Stock management: unavailable products cannot be added; successful demo orders reduce local stock.
6. Checkout: enter a name, Philippine mobile number and delivery address.
7. Payment selection: Cash on Delivery, GCash, Maya, Credit/Debit Card and Other Online Payment.
8. Order summary: subtotal, shipping and total update automatically. Shipping is PHP 150 below PHP 5,000 and free at PHP 5,000 or above.
9. Demo login: click LOG IN and enter any valid email address plus a password of at least six characters. The session is held in sessionStorage. Click LOG OUT to end the demo session.
10. Added features: stock availability indicators and cinematic hero video.

IMPORTANT LOGIN AND TRANSACTION LIMITATIONS
The login is a front-end demonstration only. It checks the email format and minimum password length in the browser; it does not verify a real account, create accounts, hash passwords, or provide secure authentication. Do not use a real password.
Checkout is also a front-end demonstration. It records a confirmation in the browser and updates browser-local stock/cart data. It does not charge payments, send payment requests, contact couriers, send email, or create a shared server-side order. Real authentication and transactions require a secure backend, database, and trusted payment gateway. Never put passwords, API keys, OAuth secrets or payment credentials in browser JavaScript.

RUBRIC CHECKLIST (TECHNICAL WEBSITE ITEMS)
- Product catalog: implemented.
- Search or filter: implemented (both are included).
- Cart: implemented.
- Checkout: implemented as a demo.
- Login: implemented as a demo; not production authentication.
- JavaScript: drives search/filter, cart quantities, totals, stock display, form validation and dynamic order confirmation.
- Added feature: stock availability display and hero video.
- Responsive UI: desktop, tablet and mobile CSS breakpoints are included.
- Technical quality: HTML, CSS and JavaScript are separated into organized files. Google Fonts require an internet connection; local images and video are included.

PRESENTATION OUTLINE (3–5 MINUTES)
0:00–0:30 — Introduction
“Good day. My project is BRÉMOIRE, a personal e-commerce website for a premium perfume collection. It is designed for customers who want to browse fragrances, check availability, add products to a cart and complete a sample checkout. Its distinguishing features are the luxury visual design, stock indicators and cinematic hero video.”

0:30–1:00 — Scope and limitations
“The website includes a home/brand story, perfume catalog, search and category filter, cart, demo login and checkout. It is a front-end academic prototype. It does not process real payments, authenticate accounts on a server or save orders to a shared database.”

1:00–2:45 — Live functionality demo
Show search and category filter; add two products; change quantity and remove one; show stock status; open checkout; select payment methods; show subtotal, shipping and total; demonstrate invalid phone/address validation; sign in using a demonstration email and password; place a demo order and show confirmation.

2:45–3:30 — JavaScript and technologies
“JavaScript renders product cards and updates the cart, stock, totals and checkout summary without reloading the page. It validates the delivery form and updates the order confirmation. HTML provides the page structure, CSS handles layout and responsiveness, and JavaScript handles interaction. The project uses Visual Studio Code or another code editor and a modern web browser. No framework or backend hosting is used in this prototype.”

3:30–4:00 — Conclusion
“BRÉMOIRE demonstrates the main front-end workflow of a small e-commerce website. The next development step would be secure server-side login, database-backed products and orders, and integration with a legitimate payment gateway.”

PRESENTATION REMINDERS
- Replace the editor name in your spoken explanation with the actual editor you used.
- Do not claim that the demo login is secure authentication or that payment is real.
- Git and hosting are not configured in this ZIP. Do not claim that they are used unless you actually set them up.
- Rehearse and keep the presentation between 3:00 and 5:00 minutes.
- Have a backup screenshot/video in case the classroom internet or browser video playback fails.
