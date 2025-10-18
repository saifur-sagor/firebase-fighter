// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBhaD1689ZbsIzFCrj1dBrs-oIEG7-LTUQ",
  authDomain: "fir-fighter-6d02b.firebaseapp.com",
  projectId: "fir-fighter-6d02b",
  storageBucket: "fir-fighter-6d02b.firebasestorage.app",
  messagingSenderId: "161466726483",
  appId: "1:161466726483:web:cd540dabe1226d8136eea6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
