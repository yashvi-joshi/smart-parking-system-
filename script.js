import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
getDatabase,
ref,
onValue
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const firebaseConfig = {

apiKey: "AIzaSyCKcF0XKK9-Zb_291aK1Np8j1MJeUKXUTA",

authDomain: "smart-parking-dashboard-8850c.firebaseapp.com",

databaseURL: "https://smart-parking-dashboard-8850c-default-rtdb.firebaseio.com",

projectId: "smart-parking-dashboard-8850c",

storageBucket: "smart-parking-dashboard-8850c.firebasestorage.app",

messagingSenderId: "654638447197",

appId: "1:654638447197:web:99e583c5ca5f6fa5ab6bb4"

};

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

const slotRef = ref(db,"Parking/Slot1");

const circle=document.getElementById("statusCircle");

const text=document.getElementById("statusText");

onValue(slotRef,(snapshot)=>{

const value=snapshot.val();

if(value=="Occupied"){

circle.className="circle red";

text.innerHTML="🔴 Occupied";

}
else{

circle.className="circle green";

text.innerHTML="🟢 Empty";

}

});