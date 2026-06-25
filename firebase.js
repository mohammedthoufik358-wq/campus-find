import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "campusfind.firebaseapp.com",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "campusfind",
  storageBucket: "campusfind.appspot.com",
  messagingSenderId: "XXXXXXXX",
  appId: "XXXXXXXX"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);