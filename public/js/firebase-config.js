/*const firebaseConfig = {
  apiKey: "AIzaSyAPC9jbUQtGpQtyfB4ERBrCC2iT6m77Oq4",
  authDomain: "agrilink-ba888.firebaseapp.com",
  databaseURL: "https://agrilink-ba888-default-rtdb.firebaseio.com/",
  projectId: "agrilink-ba888",
  storageBucket: "agrilink-ba888.appspot.com",
  messagingSenderId: "49300405487",
  appId: "1:49300405487:web:cb961b1319aaa8d1ec6f1a",
  measurementId: "G-J4Q4025JWC",
};
*/
// firebase-config.js

// Import Firebase (compat version for easier setup)
import firebase from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app-compat.js";
import "https://www.gstatic.com/firebasejs/9.22.1/firebase-auth-compat.js";
import "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore-compat.js";
import "https://www.gstatic.com/firebasejs/9.22.1/firebase-database-compat.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAPC9jbUQtGpQtyfB4ERBrCC2iT6m77Oq4",
  authDomain: "agrilink-ba888.firebaseapp.com",
  databaseURL: "https://agrilink-ba888-default-rtdb.firebaseio.com/",
  projectId: "agrilink-ba888",
  storageBucket: "agrilink-ba888.appspot.com",
  messagingSenderId: "49300405487",
  appId: "1:49300405487:web:cb961b1319aaa8d1ec6f1a",
  measurementId: "G-J4Q4025JWC"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// References to Firebase services
const auth = firebase.auth();
const firestore = firebase.firestore();
const rtdb = firebase.database();

// Optional: Use emulators when running locally
auth.useEmulator("http://127.0.0.1:9099");
firestore.useEmulator("127.0.0.1", 8080);
rtdb.useEmulator("127.0.0.1", 9000);

export { auth, firestore, rtdb };
