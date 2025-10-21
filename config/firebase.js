import admin from "firebase-admin";
import { config } from "./config.js";

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: config.firebase.projectId,
      privateKey: config.firebase.privateKey,
      clientEmail: config.firebase.clientEmail,
    }),
    databaseURL: config.firebase.databaseUrl,
    storageBucket: config.firebase.storageBucket,
  });
  console.log("🔥 Firebase Admin Initialized");
}

export const db = admin.firestore();
export const bucket = admin.storage().bucket();
