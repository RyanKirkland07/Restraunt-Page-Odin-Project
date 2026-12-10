import "./styles.css"
import { homeDiv } from "./home.js";
import { contactDiv } from "./contact.js";


// functions to load each page
function createHome(){
    let CONTENT = document.querySelector("#content");
    let count = CONTENT.children.length;
    if(count > -1){
       CONTENT.removeChild(CONTENT.firstChild);
       console.log("test");
    }
    CONTENT.appendChild(homeDiv);
}

function createMenu(){
    let CONTENT = document.querySelector("#content");
    let count = CONTENT.children.length;
    if(count > -1){
        CONTENT.removeChild(CONTENT.firstChild);
    }
}

function createContact(){
    let CONTENT = document.querySelector("#content");
    let count = CONTENT.children.length;
    if(count > -1){
        CONTENT.removeChild(CONTENT.firstChild);
    }
    CONTENT.appendChild(contactDiv);
}

// button listeners
let homeBtn = document.querySelector("#homeBtn");
let contactBtn = document.querySelector("#contactBtn");
let menuBtn = document.querySelector("#menuBtn");

homeBtn.addEventListener('click', createHome);
contactBtn.addEventListener('click', createContact);
menuBtn.addEventListener('click', createMenu);

createHome();
