




import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";

import {

  getFirestore,
  collection,
  addDoc,
  getDocs,
  onSnapshot

}
from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";


// ==========================================
// FIREBASE CONFIG
// ==========================================

  const firebaseConfig = {
    apiKey: "AIzaSyDi5jgltutZ6jgqafDP8EbuygWVm1s6hCo",
    authDomain: "gender-reveal-c720e.firebaseapp.com",
    projectId: "gender-reveal-c720e",
    storageBucket: "gender-reveal-c720e.firebasestorage.app",
    messagingSenderId: "302956582424",
    appId: "1:302956582424:web:4f897cf39214229e66d56d",
    measurementId: "G-XVK1717E4G"
  };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


// ==========================================
// ELEMENTOS
// ==========================================

const nameInput = document.getElementById("name");

const errorMessage =
document.getElementById("errorMessage");

const girlVote =
document.getElementById("girlVote");

const boyVote =
document.getElementById("boyVote");

const girlPercent =
document.getElementById("girlPercent");

const boyPercent =
document.getElementById("boyPercent");

const girlBar =
document.getElementById("girlBar");

const boyBar =
document.getElementById("boyBar");

const totalVotes =
document.getElementById("totalVotes");

const alreadyVoted =
document.getElementById("alreadyVoted");

const revealSection =
document.getElementById("revealSection");

const revealText =
document.getElementById("revealText");

const voteCard =
document.getElementById("voteCard");


// ==========================================
// FECHA REVELACIÓN
// ==========================================

const revealDate =
new Date("2026-05-13T00:05:00");


// ==========================================
// CONTADOR
// ==========================================

function updateCountdown(){

  const now = new Date().getTime();

  const distance = revealDate - now;

  if(distance <= 0){

    revealBaby();
    return;
  }

  const days =
  Math.floor(distance / (1000*60*60*24));

  const hours =
  Math.floor(
    (distance % (1000*60*60*24))
    / (1000*60*60)
  );

  const minutes =
  Math.floor(
    (distance % (1000*60*60))
    / (1000*60)
  );

  const seconds =
  Math.floor(
    (distance % (1000*60))
    / 1000
  );

  document.getElementById("days").innerText =
  days;

  document.getElementById("hours").innerText =
  hours;

  document.getElementById("minutes").innerText =
  minutes;

  document.getElementById("seconds").innerText =
  seconds;
}

setInterval(updateCountdown,1000);


// ==========================================
// VALIDACIÓN
// ==========================================

function validateName(){

  if(nameInput.value.trim() === ""){

    nameInput.classList.add("error");

    errorMessage.innerHTML =
      "El nombre es obligatorio 💕";

    errorMessage.classList.add("show");

    return false;
  }

  nameInput.classList.remove("error");

  errorMessage.classList.remove("show");

  return true;
}


// ==========================================
// VOTAR
// ==========================================

async function vote(gender){

  if(!validateName()) return;

  const userName = nameInput.value
    .trim()
    .toLowerCase();

  // VALIDAR LOCAL
  if(localStorage.getItem("gender_vote")){

    alreadyVoted.innerHTML =
      "Ya registraste tu voto 🫶";

    alreadyVoted.classList.remove("hidden");

    return;
  }

  // VALIDAR FIREBASE
  const snapshot = await getDocs(
    collection(db,"votes")
  );

  let alreadyExists = false;

  snapshot.forEach(doc=>{

    const data = doc.data();

    if(
      data.name.toLowerCase().trim()
      === userName
    ){
      alreadyExists = true;
    }
  });

  // SI YA EXISTE
  if(alreadyExists){

    nameInput.classList.add("error");

    errorMessage.innerHTML =
      "Este nombre ya realizó una votación 💕";

    errorMessage.classList.add("show");

    return;
  }

  // GUARDAR
  await addDoc(collection(db,"votes"),{

    name:userName,
    gender,
    createdAt:new Date()

  });

  localStorage.setItem(
    "gender_vote",
    "true"
  );

  alreadyVoted.innerHTML =
    "Gracias por votar 💕";

  alreadyVoted.classList.remove("hidden");

  voteCard.style.opacity = ".7";
}


// ==========================================
// BOTONES
// ==========================================

girlVote.addEventListener(
  "click",
  ()=> vote("girl")
);

boyVote.addEventListener(
  "click",
  ()=> vote("boy")
);


// ==========================================
// RESULTADOS TIEMPO REAL
// ==========================================

onSnapshot(collection(db,"votes"),

  async ()=>{

    const snapshot = await getDocs(
      collection(db,"votes")
    );

    let girl = 0;
    let boy = 0;

    snapshot.forEach(doc=>{

      const data = doc.data();

      if(data.gender === "girl"){

        girl++;

      }else{

        boy++;
      }
    });

    const total = girl + boy;

    const girlPct = total
      ? Math.round((girl / total) * 100)
      : 0;

    const boyPct = total
      ? Math.round((boy / total) * 100)
      : 0;

    girlPercent.innerHTML =
      `${girlPct}%`;

    boyPercent.innerHTML =
      `${boyPct}%`;

    girlBar.style.width =
      `${girlPct}%`;

    boyBar.style.width =
      `${boyPct}%`;

    totalVotes.innerHTML = total;
  }
);


// ==========================================
// WHATSAPP
// ==========================================

document.getElementById("shareBtn")
.addEventListener("click",()=>{

  const text = encodeURIComponent(

    "💙🎀 Vota en nuestra revelación de género ✨ " +

    window.location.href
  );

  window.open(
    `https://wa.me/?text=${text}`
  );
});




async function loadNames(){
const namesList = document.getElementById("namesList");

  const snapshot = await getDocs(collection(db,"votes"));

  namesList.innerHTML = "";

  snapshot.forEach(doc=>{

    const data = doc.data();

    const li = document.createElement("li");

    li.textContent = data.name + " ==> " + data.gender;

    namesList.appendChild(li);

  });
}



// ==========================================
// REVELACIÓN
// ==========================================

function revealBaby(){

  voteCard.style.display = "none";

  const ayudanos = document.getElementById("ayudanos");
const adivina = document.getElementById("adivina");
const stitchImg = document.getElementById("miimagen");


const votersList = document.getElementById("votersList");





  revealSection.classList.remove("hidden");
  ayudanos.classList.add("hidden");
adivina.classList.add("hidden");


loadNames();

votersList.classList.remove("hidden");



  // CAMBIAR AQUÍ
  const babyGender = "girl";

  if(babyGender === "girl"){
 stitchImg.src = "niña.jpg";


    revealText.innerHTML =
      "¡Es niña! 🎀";

    document.body.style.background =
      "linear-gradient(135deg,#ffc2d1,#ffe5ec)";


  }else{
 stitchImg.src = "niño.jpg";

    revealText.innerHTML =
      "¡Es niño! 💙";

    document.body.style.background =
      "linear-gradient(135deg,#bde0fe,#a2d2ff)";


  }

  confetti({

    particleCount:250,
    spread:140

  });
}