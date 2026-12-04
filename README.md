Verdant — Wellness E-commerce
A responsive, GitHub-ready storefront prototype built with vanilla HTML, CSS and JavaScript. No build tools or framework are required.
Features
Responsive desktop/mobile navigation
Automatic hero slideshow with arrows and pagination
Product catalogue with category filters, search and sorting
Product cards with quick-add actions
Shopping cart with quantity controls and localStorage persistence
Demo checkout form that creates an order reference
Order tracking timeline (use VRD-10482 as the sample tracking number)
Newsletter interaction demo
Run locally
Open index.html in a browser, or use a local static server:
python -m http.server 8000
Then visit http://localhost:8000.
Publish on GitHub Pages
Create a new GitHub repository.
Upload index.html, styles.css, app.js, and this README.
Open Settings → Pages.
Under Build and deployment, choose Deploy from a branch.
Select main and / (root), then save.
Important before production
This is a front-end demonstration. Checkout does not take real payments, create courier shipments, or send real email/SMS updates. Product information, testimonials, currency, contact details and policies are sample content. Before accepting orders, connect a trusted payment provider and a secure backend for inventory, customer/order records, authentication, shipment creation and courier tracking. Never put secret API keys in browser JavaScript. For health-related products, use accurate, legally reviewed product descriptions and avoid unsupported medical claims.
Customization
Edit the products array near the top of app.js to change products, categories, prices and descriptions.
Change the Verdant name, logo text, copy and contact email in index.html.
Adjust the colour palette in the :root block at the top of styles.css.
Replace the CSS product illustrations with licensed product photography when real assets are available.
