import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// optional
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBl5EPDKgn0cM9B_N7yYYggDirnv2p2gyA",
  authDomain: "mzon-clo.firebaseapp.com",
  projectId: "mzon-clo",
  storageBucket: "mzon-clo.firebasestorage.app",
  messagingSenderId: "781290425638",
  appId: "1:781290425638:web:c1da5e0c71c433a827c5e7",
  measurementId: "G-ZQRY1NF8BC",
};

const app = initializeApp(firebaseConfig);

// ✅ FIXED exports
export const auth = getAuth(app);
export const db = getFirestore(app);

// optional
const analytics = getAnalytics(app);

export default app;
