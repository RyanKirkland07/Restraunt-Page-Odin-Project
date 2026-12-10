import "./styles.css"
import { homeDiv } from "./home.js";
import { contactDiv } from "./contact.js";
import { menuDiv } from "./menu.js";

let CONTENT = document.querySelector("#content");

// functions to load each page
function createHome(){
    CONTENT.replaceChildren();
    CONTENT.appendChild(homeDiv);
}

function createMenu(){
    CONTENT.replaceChildren();
    CONTENT.appendChild(menuDiv);
}

function createContact(){
    CONTENT.replaceChildren();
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
