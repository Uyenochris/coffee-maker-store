import { firebaseConfig } from './firebase-config.js';

let auth;
let firebaseAuth;

export async function startAuth(onUserChanged) {
    const firebaseApp = await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js');
    firebaseAuth = await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
    const app = firebaseApp.initializeApp(firebaseConfig);
    auth = firebaseAuth.getAuth(app);
    firebaseAuth.onAuthStateChanged(auth, onUserChanged);
}

export async function createAccount(email, password) {
    if (!auth) throw new Error('Account service is unavailable.');
    return firebaseAuth.createUserWithEmailAndPassword(auth, email, password);
}

export async function login(email, password) {
    if (!auth) throw new Error('Account service is unavailable.');
    return firebaseAuth.signInWithEmailAndPassword(auth, email, password);
}

export async function logout() {
    return firebaseAuth.signOut(auth);
}
