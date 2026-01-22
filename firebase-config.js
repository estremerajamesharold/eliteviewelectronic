// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBON40abTW_2oeXSmAAncEUJxVgyaHdcgE",
  authDomain: "eesdatabase-14b08.firebaseapp.com",
  projectId: "eesdatabase-14b08",
  storageBucket: "eesdatabase-14b08.firebasestorage.app",
  messagingSenderId: "1033907607580",
  appId: "1:1033907607580:web:0057733467cbbb63b627d9",
  measurementId: "G-9JCLNDGRX0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);