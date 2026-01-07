// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAqMtcLsXDRETZaQhdHkgFs4V9rH0NPPPE",
  authDomain: "benefit-website-8e6ff.firebaseapp.com",
  projectId: "benefit-website-8e6ff",
  storageBucket: "benefit-website-8e6ff.firebasestorage.app",
  messagingSenderId: "450944750980",
  appId: "1:450944750980:web:7bf4c837f736332934f9d1"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

// REGISTER
function signup(){
  const name = document.getElementById("name").value;
  const dob = document.getElementById("dob").value;
  const state = document.getElementById("state").value;
  const city = document.getElementById("city").value;
  const zip = document.getElementById("zip").value;
  const address = document.getElementById("address").value;
  const nid = document.getElementById("nid").value;
  const phone = document.getElementById("phone").value;

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;

  if(password !== confirm){
    alert("Passwords do not match");
    return;
  }

  auth.createUserWithEmailAndPassword(email, password)
  .then((cred)=>{
    return db.collection("contestants").doc(cred.user.uid).set({
      name,
      dob,
      state,
      city,
      zip,
      address,
      nationalID_last4: nid,
      phone,
      email,
      createdAt: new Date()
    });
  })
  .then(()=>{
    alert("Registration successful!");
  })
  .catch(error=>{
    alert(error.message);
  });
}

// LOGIN
function login(){
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  auth.signInWithEmailAndPassword(email, password)
  .then(()=>{
    alert("Login successful!");
  })
  .catch(error=>{
    alert(error.message);
  });
}