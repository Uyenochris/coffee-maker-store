// Page templates and product displays
export async function loadPage(page) {
    const response = await fetch('views/' + page + '.html');
    if (!response.ok) throw new Error('Could not load views/' + page + '.html.');
    document.getElementById('main').innerHTML = await response.text();
}

export function showProducts(products) {
    let html = '';
    let count = 0;
    for (const product of products) {
        let colors = '';
        for (const color of product.colors) {
            colors += `<span style="background:${color}"></span>`;
        }
        const savings = product.originalPrice - product.price;
        html += `
            <article class="product">
                <span class="product-tag" style="background:${product.tagColor}">${product.tag}</span>
                <div class="product-photo"><img src="${product.image}" alt="${product.name}"></div>
                <div class="product-info">
                    <div class="color" aria-label="Available colors">${colors}</div>
                    <h3>${product.name}</h3>
                    <div class="price-row"><div><strong>$${product.kitPrice.toFixed(2)}</strong><s>$${product.originalPrice.toFixed(2)}</s></div><b>with Keurig® Starter Kit</b></div>
                    <div class="price-row site-price"><div><strong>$${product.price.toFixed(2)}</strong>${savings > 0 ? `<s>$${product.originalPrice.toFixed(2)}</s>` : ''}</div><b>${savings > 0 ? `Site deal: $${savings.toFixed(2)} Off` : ''}</b></div>
                    ${product.tag.includes('CYBERBREWZ') ? '<p class="coupon"><b>Coupon</b><br>UP TO 50% OFF – CYBERBREWZ<br>Excludes Keurig Starter Kit</p>' : ''}
                    <p class="rating"><span>${'★'.repeat(Math.round(product.rating))}${'☆'.repeat(5 - Math.round(product.rating))}</span> ${product.rating.toFixed(1)} | (${product.reviews})</p>
                    <p class="shipping-note"><svg viewBox="0 0 28 20" aria-hidden="true"><path d="M1 2h17v13H1z M18 6h5l4 4v5h-9 M1 6h10 M1 10h8"/><circle cx="6" cy="16" r="3"/><circle cx="22" cy="16" r="3"/></svg> Free shipping</p>
                    <label class="compare"><input type="checkbox"> Compare</label>
                    <button class="buy" data-buy="${product.id}">BUY NOW</button>
                </div>
            </article>`;
        count++;
        if (count === 7) {
            html += `<aside class="kit-ad"><div class="kit-top">KEURIG® STARTER KIT OFFER</div><h2>K-Duo®<small>Moonlight Edition</small></h2><p>+ any 4 boxes or bags of coffee</p><strong>JUST $49.99</strong><img src="images/kit-photo.jpg" alt="K-Duo coffee maker starter kit"><p>Enjoy both ground coffee and K-Cup® pods.</p><span class="kit-button">BUILD YOUR KIT</span><small>Starter Kit offer</small></aside>`;
        }
    }
    document.getElementById('product-grid').innerHTML = html;
}

export function updateCount(count) {
    document.getElementById('cart-count').textContent = count;
    document.getElementById('cart-link').setAttribute('aria-label', 'Cart, ' + count + ' items');
}

export function showCart(cart, total) {
    let html = '';
    for (const product of cart) {
        html += `
            <article class="cart-row">
                <img src="${product.image}" alt="${product.name}"
                     onerror="this.onerror=null; this.src='${product.fallback}'">
                <div>
                    <h2>${product.name}</h2>
                    <p>${product.color}</p>
                </div>
                <strong>$${product.price.toFixed(2)}</strong>
            </article>`;
    }
    if (cart.length === 0) {
        html = '<p>Your cart is empty.</p>';
    }
    document.getElementById('cart-items').innerHTML = html;
    document.getElementById('cart-items-count').textContent = cart.length + (cart.length === 1 ? ' item' : ' items');
    document.getElementById('cart-total').textContent = '$' + total.toFixed(2);
}

export function showAccount(user) {
    document.getElementById('account-label').textContent = user ? 'My Account' : 'Account';
    const account = document.getElementById('account-content');
    if (!account) return;

    if (user) {
        account.innerHTML = `
            <div class="auth-card">
                <h2>Welcome back!</h2>
                <p id="user-email"></p>
                <button class="buy" id="logout">LOG OUT</button>
            </div>`;
        document.getElementById('user-email').textContent = user.email;
    } else {
        account.innerHTML = `
            <div class="account-options">
                <div class="auth-card">
                    <h2>Returning customer</h2>
                    <p>Log in to your account.</p>
                    <a class="buy" href="#/login">LOG IN</a>
                </div>
                <div class="auth-card">
                    <h2>New customer</h2>
                    <p>Create an account to get started.</p>
                    <a class="buy" href="#/register">CREATE ACCOUNT</a>
                </div>
            </div>`;
    }
}
