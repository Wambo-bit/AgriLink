import { db } from "./firebase-utils.js";
import { collection, getDocs } 
  from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("results");

if (searchBtn) {
  searchBtn.addEventListener("click", async () => {
    resultsDiv.innerHTML = "";
    const snap = await getDocs(collection(db, "listings"));
    snap.forEach(doc => {
      const d = doc.data();
      resultsDiv.innerHTML += `<div class="card">
        <h3>${d.crop}</h3>
        <p>${d.quantity}kg @ ${d.price} KES</p>
      </div>`;
    });
  });
}
