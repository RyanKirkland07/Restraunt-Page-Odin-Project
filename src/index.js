import "./styles.css"
import { homeDiv } from "./home.js";
const CONTENT = document.querySelector("#content");

function createHome(){
    CONTENT.removeChild(CONTENT.firstChild);
    CONTENT.appendChild(homeDiv);
}


createHome();