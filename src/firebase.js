// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCrCXVbtdsr3roJ-Z1wXLZ9p00MEa-Jj4w",
  authDomain: "devwebas2.firebaseapp.com",
  projectId: "devwebas2",
  storageBucket: "devwebas2.firebasestorage.app",
  messagingSenderId: "409930226005",
  appId: "1:409930226005:web:6b9fe9e03a0ac60396b7dc",
  measurementId: "G-NMD3669RZ4"
};

// Inicializa o app Firebase
const app = initializeApp(firebaseConfig);

// Exporta autenticação e firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
