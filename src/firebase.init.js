// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA3cS1Qu5If3uGZn1cQGmQO3JWBxKKpjlU",
  authDomain: "assignment-10-c886c.firebaseapp.com",
  projectId: "assignment-10-c886c",
  storageBucket: "assignment-10-c886c.firebasestorage.app",
  messagingSenderId: "936165282981",
  appId: "1:936165282981:web:357eb10964d715cafaa94c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;