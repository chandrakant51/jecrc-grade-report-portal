import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_AUTH_DOMAIN",
//   projectId: "YOUR_PROJECT_ID",
//   storageBucket: "YOUR_STORAGE_BUCKET",
//   messagingSenderId: "YOUR_SENDER_ID",
//   appId: "YOUR_APP_ID"
// };

const firebaseConfig = {
  apiKey: "AIzaSyAzBGpYD1pAxoZLpcDmA5sZWsZ4brWPgf4",
  authDomain: "ck-jecrc.firebaseapp.com",
  projectId: "ck-jecrc",
  storageBucket: "ck-jecrc.firebasestorage.app",
  messagingSenderId: "391118422078",
  appId: "1:391118422078:web:52b3f04fcb36a91664516f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);