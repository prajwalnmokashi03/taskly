import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBYjnzNhZROBMD3TK3QrcUJYVpKPYuppjg",
    authDomain: "taskly-app-178e0.firebaseapp.com",
    projectId: "taskly-app-178e0",
    storageBucket: "taskly-app-178e0.firebasestorage.app",
    messagingSenderId: "448431045855",
    appId: "1:448431045855:web:9d011ee5013f2f77f6bd6a",
    measurementId: "G-VDZGXDBDSX"
};

import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from "firebase/firestore";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = initializeFirestore(app, {
    experimentalForceLongPolling: true,
});
