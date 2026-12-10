import "./styles.css";

// create home div
let homeDiv = document.createElement("div");
homeDiv.id = "home";

// create heading element
let newElement = document.createElement("h1");
newElement.textContent = "Odin Restraunt";
homeDiv.append(newElement);

// create p element for info
newElement = document.createElement("p");
newElement.textContent = "At Odin Restraunt, We Make The Best Food, With The Best Service";
homeDiv.append(newElement);

// create div for review
newElement = document.createElement("div");
newElement.classList.add("circle");
newElement.id = "review";
// p element for review text
let text = document.createElement("p");
text.textContent = "Greatest feast in all nine realms!";
newElement.append(text);
// p element for name text
text = document.createElement("p");
text.textContent = "-Thor Odinson";
// text.setAttribute("style", "float: right;");
newElement.append(text);

text = null;

homeDiv.append(newElement);

// div for business hours
newElement = document.createElement("div");
newElement.classList.add("rectangle");
// hours heading
text = document.createElement("h2");
text.textContent = "Hours";
newElement.append(text);
// hours list
let list = document.createElement("ul");
const TIME = "8:00 - 20:00";
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

for(let day of DAYS){
    text = document.createElement("li");
    text.textContent = `${day}: ${TIME}`;
    list.append(text);
}
newElement.append(list);
homeDiv.append(newElement);

export { homeDiv };

