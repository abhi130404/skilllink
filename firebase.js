// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAgvO0XvRFKS1Ilvfb9WZz8T8JictdkWsQ",
  authDomain: "skilllink-6593c.firebaseapp.com",
  projectId: "skilllink-6593c",
  storageBucket: "skilllink-6593c.firebasestorage.app",
  messagingSenderId: "955268784211",
  appId: "1:955268784211:web:0f11fd39333b43d12126a6",
  measurementId: "G-8VPZ72XVE0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
