import { auth, db } from "./firebase-utils.js";
import { collection, addDoc, query, where, getDocs } 
  from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import "./charts.js";

const listingForm = document.getElementById("listingForm");
const myListingsDiv = document.getElementById("myListings");
const postStatus = document.getElementById("postStatus");

if (listingForm) {
  listingForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const crop = document.getElementById("crop").value;
    const quantity = parseInt(document.getElementById("quantity").value);
    const price = parseInt(document.getElementById("price").value);

    await addDoc(collection(db, "listings"), {
      crop, quantity, price, user_id: auth.currentUser.uid,
      timestamp: Date.now()
    });
    postStatus.textContent = "✅ Listing posted!";
  });
}

async function loadListings() {
  if (!auth.currentUser) return;
  const q = query(collection(db, "listings"), where("user_id", "==", auth.currentUser.uid));
  const snap = await getDocs(q);
  myListingsDiv.innerHTML = "";
  snap.forEach(doc => {
    const d = doc.data();
    myListingsDiv.innerHTML += `<div class="card">${d.crop} — ${d.quantity}kg @ ${d.price} KES</div>`;
  });
}

auth.onAuthStateChanged(u => {
  if (u) loadListings();
});
