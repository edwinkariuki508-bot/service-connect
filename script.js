// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCZ8osvb3M5MfzGyhjmPQfNYmm70wguWtE",
  authDomain: "service-connect-e1971.firebaseapp.com",
  projectId: "service-connect-e1971",
  storageBucket: "service-connect-e1971.firebasestorage.app",
  messagingSenderId: "388905360617",
  appId: "1:388905360617:web:10af0a6c5521e87242a478",
  measurementId: "G-RSL6XZK5B8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);



// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Get references
const auth = firebase.auth();
const db = firebase.firestore();

// ===============================
// 2️⃣ Sign Up
// ===============================
async function signUpUser(email, password, userType) {
  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    const user = userCredential.user;

    // Save extra info in Firestore
    await db.collection("users").doc(user.uid).set({
      email: email,
      userType: userType,
      createdAt: new Date()
    });

    alert("Signup successful! You can now log in.");
    window.location.href = "client-login.html"; // or provider-login.html
  } catch (error) {
    alert(error.message);
  }
}

// ===============================
// 3️⃣ Login
// ===============================
async function loginUser(email, password) {
  try {
    await auth.signInWithEmailAndPassword(email, password);
    alert("Login successful!");
    window.location.href = "client-dashboard.html"; // adjust based on userType
  } catch (error) {
    alert(error.message);
  }
}

// ===============================
// 4️⃣ Logout
// ===============================
function logoutUser() {
  auth.signOut().then(() => {
    alert("Logged out.");
    window.location.href = "index.html";
  });
}


document.addEventListener("DOMContentLoaded", () => {

  // Client signup
  const clientForm = document.getElementById("clientSignupForm");
  if (clientForm) {
    clientForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("clientName").value;
      const email = document.getElementById("clientEmail").value;
      const password = document.getElementById("clientPassword").value;

      try {
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // Save client data
        await firebase.firestore().collection("users").doc(user.uid).set({
          name: name,
          email: email,
          userType: "client",
          createdAt: new Date()
        });

        alert("Signup successful! You can now log in.");
        window.location.href = "client-login.html";
      } catch (error) {
        document.getElementById("clientSignupError").textContent = error.message;
      }
    });
  }

  // Provider signup
  const providerForm = document.getElementById("providerSignupForm");
  if (providerForm) {
    providerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("providerName").value;
      const email = document.getElementById("providerEmail").value;
      const password = document.getElementById("providerPassword").value;

      try {
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // Save provider data
        await firebase.firestore().collection("users").doc(user.uid).set({
          name: name,
          email: email,
          userType: "provider",
          createdAt: new Date()
        });

        alert("Signup successful! You can now log in.");
        window.location.href = "provider-login.html";
      } catch (error) {
        document.getElementById("providerSignupError").textContent = error.message;
      }
    });
  }

});


// ===============================
// PASSWORD STRENGTH CHECKER
// ===============================
function checkPasswordStrength(password, displayElement) {
  let strength = 0;

  // Rules
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  // Display results
  if (strength <= 2) {
    displayElement.textContent = "Weak password";
    displayElement.className = "strength-text strength-weak";
  } else if (strength === 3 || strength === 4) {
    displayElement.textContent = "Medium strength";
    displayElement.className = "strength-text strength-medium";
  } else {
    displayElement.textContent = "Strong password 💪";
    displayElement.className = "strength-text strength-strong";
  }
}

// ===============================
// MONITOR PASSWORD FIELDS
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  // For client signup
  const clientPasswordInput = document.getElementById("clientPassword");
  const clientStrengthText = document.getElementById("clientPasswordStrength");
  if (clientPasswordInput && clientStrengthText) {
    clientPasswordInput.addEventListener("input", () => {
      checkPasswordStrength(clientPasswordInput.value, clientStrengthText);
    });
  }

  // For provider signup
  const providerPasswordInput = document.getElementById("providerPassword");
  const providerStrengthText = document.getElementById("providerPasswordStrength");
  if (providerPasswordInput && providerStrengthText) {
    providerPasswordInput.addEventListener("input", () => {
      checkPasswordStrength(providerPasswordInput.value, providerStrengthText);
    });
  }
});
