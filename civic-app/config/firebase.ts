import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDcg49FmjFtKsMl1lA_QKraBNWkv2vFTxg",
  authDomain: "civic-41915.firebaseapp.com",
  projectId: "civic-41915",
  storageBucket: "civic-41915.firebasestorage.app",
  messagingSenderId: "407850496832",
  appId: "1:407850496832:web:180b92cb61365a663d00a5",
  measurementId: "G-EQ1X7SQ5Q9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

