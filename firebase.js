// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from 'firebase/auth'
import { getDatabase } from 'firebase/database'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBEjPmDtykrUubIR3sCH78YU-4Qmr9GAZQ",
  authDomain: "bluedi.firebaseapp.com",
  databaseURL: "https://bluedi-default-rtdb.firebaseio.com",
  projectId: "bluedi",
  storageBucket: "bluedi.firebasestorage.app",
  messagingSenderId: "997476975399",
  appId: "1:997476975399:web:0b20bdc517d7a5c9005f02",
  measurementId: "G-QV38ERL5EE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app)
export const rtdb = getDatabase(app)