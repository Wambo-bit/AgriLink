// seed.js - Seed Firestore & Realtime Database
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "http://127.0.0.1:9000?ns=agrilink-ba888" // RTDB emulator URL
});

// Firestore reference
const firestore = admin.firestore();

// Realtime Database reference
const rtdb = admin.database();

// Sample data
const users = [
  { id: "farmer1", role: "farmer", name: "John", location: "Nairobi", credit_score: 20 },
  { id: "buyer1", role: "buyer", name: "Mary", location: "Kisumu" }
];

const listings = [
  { crop: "Maize", quantity: 200, price: 32, location: "Nairobi", user_id: "farmer1" },
  { crop: "Beans", quantity: 100, price: 90, location: "Kisumu", user_id: "farmer1" }
];

const prices = [
  { crop: "Maize", price: 32, location: "Nairobi" },
  { crop: "Beans", price: 90, location: "Kisumu" },
  { crop: "Tomatoes", price: 55, location: "Eldoret" }
];

async function seedFirestore() {
  // Seed users
  for (const u of users) {
    await firestore.collection("users").doc(u.id).set(u);
  }

  // Seed listings
  for (const l of listings) {
    await firestore.collection("listings").add(l);
  }

  // Seed market_prices
  for (const p of prices) {
    await firestore.collection("market_prices").add(p);
  }

  console.log("✅ Firestore seeded!");
}

async function seedRealtimeDB() {
  // Seed users
  const rtdbUsers = users.reduce((acc, u) => {
    acc[u.id] = u;
    return acc;
  }, {});
  await rtdb.ref("users").set(rtdbUsers);

  // Seed listings
  await rtdb.ref("listings").set(listings);

  // Seed market prices
  await rtdb.ref("market_prices").set(prices);

  console.log("✅ Realtime Database seeded!");
}

async function run() {
  try {
    await seedFirestore();
    await seedRealtimeDB();
    console.log("🎉 All data seeded successfully!");
  } catch (err) {
    console.error("❌ Error seeding data:", err);
  } finally {
    process.exit();
  }
}

run();
