// Firebase Cloud Functions for AgriLink
const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();
const db = admin.firestore();
const fcm = admin.messaging();

// 🔔 Notify buyers when new listing is added
exports.notifyBuyers = functions.firestore
  .document("listings/{listingId}")
  .onCreate(async (snap, context) => {
    const listing = snap.data();
    const crop = listing.crop;

    // Find buyers (for simplicity: all users with role=buyer)
    const buyersSnap = await db.collection("users").where("role", "==", "buyer").get();

    const tokens = [];
    buyersSnap.forEach(doc => {
      if (doc.data().fcmToken) {
        tokens.push(doc.data().fcmToken);
      }
    });

    if (tokens.length > 0) {
      const payload = {
        notification: {
          title: "New Listing Posted",
          body: `${crop} available at ${listing.price} KES/kg`,
        },
      };
      await fcm.sendToDevice(tokens, payload);
    }

    return null;
  });
