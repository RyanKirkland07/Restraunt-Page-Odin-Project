import "./styles.css"
import { homeDiv } from "./home.js";
const CONTENT = document.querySelector("#content");

// functions to load each page
function createHome(){
    if(CONTENT.children.length > 0){
        CONTENT.removeChild(CONTENT.firstChild);
    }
    CONTENT.appendChild(homeDiv);
}

function createMenu(){
    if(CONTENT.children.length > 0){
        CONTENT.removeChild(CONTENT.firstChild);
    }
}

function createContact(){
    if(CONTENT.children.length > 0){
        CONTENT.removeChild(CONTENT.firstChild);
    }
}

// button listeners
let homeBtn = document.querySelector("#home");
let contactBtn = document.querySelector("#contact");
let menuBtn = document.querySelector("#menu");

homeBtn.addEventListener('click', createHome);
contactBtn.addEventListener('click', createContact);
menuBtn.addEventListener('click', createMenu);

createHome();