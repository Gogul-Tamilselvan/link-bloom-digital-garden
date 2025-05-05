
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB_4J1saWo31Y3KbfbSnlYpTV4v8zVa54U",
  authDomain: "linktree-clone-dc67d.firebaseapp.com",
  projectId: "linktree-clone-dc67d",
  storageBucket: "linktree-clone-dc67d.firebasestorage.app",
  messagingSenderId: "305217133624",
  appId: "1:305217133624:web:1bdf5ed9d0e7da0c1c1acd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
