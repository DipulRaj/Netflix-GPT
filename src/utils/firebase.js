// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB34BjXAQGfEOOBwDZr1ONeVuVWISmPrL0",
  authDomain: "netflix-gpt-2ea01.firebaseapp.com",
  projectId: "netflix-gpt-2ea01",
  storageBucket: "netflix-gpt-2ea01.firebasestorage.app",
  messagingSenderId: "741299195393",
  appId: "1:741299195393:web:3abe41b048f7580d437a00",
  measurementId: "G-H18B981T4G",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
