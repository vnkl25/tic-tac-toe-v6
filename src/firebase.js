import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator  } from "firebase/firestore";
import { getStorage, connectStorageEmulator } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAs3fNrd83VVbH4tYjwAZkWA_xcDlAzaHs",
  authDomain: "tic-tac-toe-v6.firebaseapp.com",
  projectId: "tic-tac-toe-v6",
  storageBucket: "tic-tac-toe-v6.firebasestorage.app",
  messagingSenderId: "669749496118",
  appId: "1:669749496118:web:3072ecaf9368c456af4b97"
};

const app = initializeApp(firebaseConfig);

// Auth 
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Firestore
const db = getFirestore(app);

// Storage
const storage = getStorage(app);

// Only connect to emulators when running locally
if (window.location.hostname === "localhost") {
  connectAuthEmulator(auth, "http://localhost:9099");
  connectFirestoreEmulator(db, "localhost", 8080);
  connectStorageEmulator(storage, "localhost", 9199);
}

export { auth, provider };
export  { db };
export { storage };
