import { firebaseConfig } from './firebase-config.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { saveUserProfile } from './firebase-utils.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const googleBtn = document.getElementById('googleBtn');
const emailForm = document.getElementById('emailSignUpForm');

if (googleBtn) googleBtn.addEventListener('click', async () => {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    await saveUserProfile(user.uid, { id: user.uid, name: user.displayName, email: user.email, role: 'farmer' });
    window.location.href = 'farmer.html';
  } catch (e) { console.error(e); }
});

if (emailForm) {
  emailForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const role = document.getElementById('role').value;
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await saveUserProfile(cred.user.uid, { id: cred.user.uid, name: email.split('@')[0], email, role });
      window.location.href = role === 'farmer' ? 'farmer.html' : 'buyer.html';
    } catch (err) { console.error(err); alert(err.message); }
  });
}
