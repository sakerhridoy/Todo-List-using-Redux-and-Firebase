// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjWZAPQhXWqoqQ_4SIGXM5uJ2bSfPGTPs",
  authDomain: "todos-60cb5.firebaseapp.com",
  databaseURL: "https://todos-60cb5-default-rtdb.firebaseio.com",
  projectId: "todos-60cb5",
  storageBucket: "todos-60cb5.firebasestorage.app",
  messagingSenderId: "835663210920",
  appId: "1:835663210920:web:c52d34d0bd89303fb9d59d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default firebaseConfig