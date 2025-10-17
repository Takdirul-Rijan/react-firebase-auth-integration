// DANGER!!!!
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBZrqovVLx-6cYfCbsBUp0rEkfAELpVWtw",
  authDomain: "react-firebase-authinteg-1c7e5.firebaseapp.com",
  projectId: "react-firebase-authinteg-1c7e5",
  storageBucket: "react-firebase-authinteg-1c7e5.firebasestorage.app",
  messagingSenderId: "267333882063",
  appId: "1:267333882063:web:59c62a9ee81f0126f3e7ba",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
