
 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js"
  import { getDatabase,ref,push,onValue,remove } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-database.js"
const firebaseConfig = {
    databaseURL:"https://lead-tracker-app-643b8-default-rtdb.firebaseio.com/"
}
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
const database=getDatabase(app)
const referenceInDB=ref(database,"leads")


const saveLeadBtn = document.getElementById("input-btn");
const deleteBtn=document.getElementById("delete-btn");
const inputEl = document.getElementById("input-el");
let ulEl = document.getElementById("ul-el");


function render(leads) {
    let listItems = "";
    for (let i = 0; i < leads.length; i++) {
        listItems += `
        <li> 
        <a href='${leads[i]}' target='_blank'>${leads[i]}
        </a>
        </li>`;
   }
   ulEl.innerHTML = listItems;
}

onValue(referenceInDB,function(snapshot){
      if(snapshot.exists()){
      const leads= Object.values(snapshot.val())
      render(leads)
      }
})

saveLeadBtn.addEventListener("click", function(){
      push(referenceInDB,inputEl.value)
      inputEl.value = "";
})

deleteBtn.addEventListener("click", function(){
    remove(referenceInDB)
    ulEl.textContent="";
})
