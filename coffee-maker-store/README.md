# Coffee Maker Store

## About the website

The Coffee Maker Store is an online storefront inspired by Keurig. I wanted to create a website where customers could browse different coffee makers, compare prices, add items to a shopping cart, and manage an account. The design uses a brown and green color palette, promotional banners, a four-column product grid, and product cards, and a layout that adapts to desktop and mobile screens.

## Live website

- **Website:** [Web 4](REPLACE_WITH_YOUR_WEB_4_URL)
- **Repository:** [GitHub](REPLACE_WITH_YOUR_GITHUB_REPOSITORY_URL)

## Features

- Fifteen coffee makers displayed from a local JSON file, with product photos, names, prices, and Buy Now buttons.
- Shopping cart with an item count, product details, total price, and Empty Cart button.
- Cart saved in browser localStorage so items remain after refreshing the page.
- Account creation, login, and logout through Firebase Authentication using an email address and password.
- Alerts for cart changes, successful account actions, and account errors.
- Responsive layout for desktop, tablet, and mobile devices.
- Single-page navigation with URL hashes and dynamically loaded HTML views.

## Technologies

HTML, CSS, JavaScript, JSON, Firebase Authentication, and browser localStorage.

## Project structure

The website uses the Model-View-Controller (MVC) pattern. The model manages product and cart data, the view displays page content, and the controller connects the model and view to navigation and user actions.

| File or folder | Purpose |
| --- | --- |
| `index.html` | Header, navigation, footer, and main content area |
| `css/style.css` | Website styling and responsive layouts |
| `data/products.json` | Coffee maker catalog |
| `js/model.js` | Product and shopping cart data |
| `js/view.js` | Page injection and product rendering |
| `js/controller.js` | Navigation and event handling |
| `js/auth.js` | Firebase account creation, login, and logout |
| `js/firebase-config.js` | Firebase web application configuration |
| `views/` | Shop, cart, account, login, and registration pages |
| `images/` | Local coffee maker and promotional photos |

## How it works

The shop reads its catalog from the JSON file and creates a product card for each coffee maker. Clicking Buy Now adds the product to the cart and updates the count in the header. The cart displays every selected product and calculates the total. The account icon opens the account page, where visitors can log in or create an account. Firebase manages authentication, while the cart is saved locally in the browser.

The storefront runs on a web server and requires a configured Firebase web app with Email/Password authentication enabled for account features. It does not collect payments or process real orders. Product prices and promotions are illustrative. The purchase price in the cart is the displayed site price, not the Starter Kit price.

## Running locally

Extract the entire project folder. Open that folder in VS Code and launch `index.html` using Live Server. Keep the `css`, `js`, `data`, `views`, and `images` folders next to `index.html`.

## Credits

- Design and product photos (from storefront reference screenshots): [Keurig](https://www.keurig.com/c/coffeemakers101)
- Authentication: [Firebase](https://firebase.google.com/)

This website is an independent storefront demonstration and is not affiliated with Keurig.
