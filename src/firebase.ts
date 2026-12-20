import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore/lite";
import firebaseConfig from "../firebase-applet-config.json";

const app = initializeApp(firebaseConfig);

// Use Firestore Lite (stateless HTTPS REST) to avoid stalled WebChannel streams behind proxies, iframes, and strict browsers
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

export const auth = getAuth(app);

// Single startup connectivity check
async function testConnection() {
  try {
    await getDoc(doc(db, "test", "connection"));
  } catch (error) {
    if (error instanceof Error && error.message.toLowerCase().includes("offline")) {
      console.warn("Firestore is currently unreachable; using local catalog until reconnected.");
    }
  }
}
testConnection();
