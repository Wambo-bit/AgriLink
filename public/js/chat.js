import { db, auth } from "./firebase-utils.js";
import { collection, addDoc, query, orderBy, onSnapshot } 
  from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

export function startChat(roomId, chatDiv, input, sendBtn) {
  const messagesRef = collection(db, "messages");

  sendBtn.addEventListener("click", async () => {
    await addDoc(messagesRef, {
      roomId,
      sender_id: auth.currentUser.uid,
      text: input.value,
      timestamp: Date.now()
    });
    input.value = "";
  });

  const q = query(messagesRef, orderBy("timestamp", "asc"));
  onSnapshot(q, snap => {
    chatDiv.innerHTML = "";
    snap.forEach(doc => {
      const d = doc.data();
      if (d.roomId === roomId) {
        chatDiv.innerHTML += `<div><b>${d.sender_id}</b>: ${d.text}</div>`;
      }
    });
  });
}
