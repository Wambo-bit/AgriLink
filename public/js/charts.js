import { db } from "./firebase-utils.js";
import { collection, getDocs } 
  from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const ctx = document.getElementById("priceChart");
if (ctx) {
  (async () => {
    const snap = await getDocs(collection(db, "market_prices"));
    const crops = [];
    const prices = [];
    snap.forEach(doc => {
      const d = doc.data();
      crops.push(d.crop);
      prices.push(d.price);
    });
    new Chart(ctx, {
      type: "line",
      data: {
        labels: crops,
        datasets: [{ label: "KES/kg", data: prices, borderColor: "#2E7D32" }]
      }
    });
  })();
}
