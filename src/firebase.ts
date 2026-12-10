// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDocFromServer } from "firebase/firestore";
import firebaseConfigData from '../firebase-applet-config.json';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCkuUDLYHsOi2Idy-tlnK1wtdfFR-7jtPw",
  authDomain: "gen-lang-client-0664691222.firebaseapp.com",
  projectId: "gen-lang-client-0664691222",
  storageBucket: "gen-lang-client-0664691222.firebasestorage.app",
  messagingSenderId: "739010882386",
  appId: "1:739010882386:web:03113b50cf1a0da75b688b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfigData.firestoreDatabaseId || '(default)');
export const auth = getAuth(app);

// Test connection
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}
testConnection();
