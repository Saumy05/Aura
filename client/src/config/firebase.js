import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAvssvQiOb882OnxLvx3NR5duYwGFiyUSE",
  authDomain: "aura-6f4c0.firebaseapp.com",
  projectId: "aura-6f4c0",
  storageBucket: "aura-6f4c0.firebasestorage.app",
  messagingSenderId: "218302496259",
  appId: "1:218302496259:web:79e05a58edc36f5eec5836",
  measurementId: "G-EXL371K2T0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
