import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD_Xz5ntf6ZnBdW12jNOMcj4hcX8ezOfx4",
  authDomain: "englishlab221.firebaseapp.com",
  projectId: "englishlab221",
  storageBucket: "englishlab221.firebasestorage.app",
  messagingSenderId: "574557064874",
  appId: "1:574557064874:web:f57af6ce86dcfa8c94cad3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export default app;
