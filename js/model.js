// Products and shopping cart
let products = [];
let cart = [];
try {
    cart = JSON.parse(localStorage.getItem('coffeeStoreCartV2') || '[]');
    if (!Array.isArray(cart)) cart = [];
} catch (error) {
    cart = [];
}

export async function loadProducts() {
    const response = await fetch('data/products.json');
    if (!response.ok) throw new Error('Could not load data/products.json.');
    products = await response.json();
    cart = cart.filter(product => product && products.some(item => item.id === product.id));
    cart = cart.map(product => products.find(item => item.id === product.id));
    return products;
}

export function addToCart(id) {
    const product = products.find(product => product.id === id);
    if (!product) return;
    cart.push(product);
    localStorage.setItem('coffeeStoreCartV2', JSON.stringify(cart));
}

export function getCart() {
    return cart;
}

export function getCount() {
    return cart.length;
}

export function getTotal() {
    let total = 0;
    for (const product of cart) {
        total += product.price;
    }
    return total;
}

export function emptyCart() {
    cart = [];
    localStorage.removeItem('coffeeStoreCartV2');
}
