import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDBjrMTe_PE6awf9zZ1tzfeYFud1Zd7SXA",
  authDomain: "inventory-management-65132.firebaseapp.com",
  projectId: "inventory-management-65132",
  storageBucket: "inventory-management-65132.firebasestorage.app",
  messagingSenderId: "200094170737",
  appId: "1:200094170737:web:c7c5b09ae3de39c29d25d0",
  measurementId: "G-K11QGTNTDB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
