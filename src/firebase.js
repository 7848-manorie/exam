import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAduEZdrTFNZifDYZD7NuSux6hGXslVxZI",
  authDomain: "exam-43390.firebaseapp.com",
  databaseURL: "https://exam-43390-default-rtdb.firebaseio.com",
  projectId: "exam-43390",
  storageBucket: "exam-43390.firebasestorage.app",
  messagingSenderId: "650309762569",
  appId: "1:650309762569:web:d70b527d3db54cd81d82d8",
  measurementId: "G-69RD084LSN"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);