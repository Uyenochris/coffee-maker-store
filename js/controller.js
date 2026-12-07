import * as model from './model.js';
import * as view from './view.js';
import * as auth from './auth.js';

let products = [];
let user = null;
let authReady;

// Load the page selected in the URL.
async function navigate() {
    let page = location.hash.substring(2) || 'shop';
    const pages = ['shop', 'cart', 'account', 'login', 'register'];
    if (!pages.includes(page)) page = 'shop';
    if (user && (page === 'login' || page === 'register')) {
        location.hash = '/account';
        return;
    }

    try {
        await view.loadPage(page);
    } catch (error) {
        showError(error);
        return;
    }
    if (page === 'shop') view.showProducts(products);
    if (page === 'cart') updateCart();
    if (page === 'account') view.showAccount(user);
    window.scrollTo(0, 0);
}

function updateCart() {
    view.updateCount(model.getCount());
    view.showCart(model.getCart(), model.getTotal());
}

// Shopping cart and account buttons
document.addEventListener('click', async function (event) {
    const button = event.target;
    if (button.dataset.buy) {
        model.addToCart(button.dataset.buy);
        view.updateCount(model.getCount());
        alert('Coffee maker added to your cart!');
    }
    if (button.id === 'empty-cart') {
        model.emptyCart();
        updateCart();
        alert('Your cart is now empty.');
    }
    if (button.id === 'logout') {
        try {
            await auth.logout();
            user = null;
            view.showAccount(user);
            alert('You have been logged out.');
        } catch (error) {
            alert(error.message);
        }
    }
});

// Login and account creation
document.addEventListener('submit', async function (event) {
    event.preventDefault();
    const form = event.target;
    if (form.id !== 'auth-form') return;

    const email = form.elements.email.value;
    const password = form.elements.password.value;
    const button = form.querySelector('button');
    button.disabled = true;
    try {
        await authReady;
        let result;
        if (form.dataset.mode === 'register') {
            if (password !== form.elements.confirm.value) {
                alert('Passwords do not match.');
                return;
            }
            result = await auth.createAccount(email, password);
            alert('Your account has been created!');
        } else {
            result = await auth.login(email, password);
            alert('You are now logged in!');
        }
        user = result.user;
        view.showAccount(user);
        location.hash = '/account';
    } catch (error) {
        alert(error.message);
    } finally {
        button.disabled = false;
    }
});

async function init() {
    products = await model.loadProducts();
    view.updateCount(model.getCount());
    authReady = auth.startAuth(function (currentUser) {
        user = currentUser;
        view.showAccount(user);
    }).catch(function (error) {
        console.error(error.message);
    });

    window.addEventListener('hashchange', navigate);
    if (!location.hash) {
        history.replaceState(null, '', '#/shop');
    }
    await navigate();
}

function showError(error) {
    document.getElementById('main').textContent = error.message + ' Check that all project folders were extracted and open the site using Live Server.';
    console.error(error);
}

init().catch(showError);
