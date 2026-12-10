let contactDiv = document.createElement("div");
contactDiv.id = "contact";

// contact box
let contactBox = document.createElement("div");
contactBox.classList.add("rectangle");

//heading
let heading = document.createElement("h1");
heading.textContent = "Contact Us At:"
contactBox.append(heading);

//contacts list
let contactList = document.createElement("ul");

let currentItem = document.createElement("li");
currentItem.textContent = "Email: odin@valhalla.com";
contactList.append(currentItem);

currentItem = document.createElement("li");
currentItem.textContent = "Phone: 47 1800 ODIN";
contactList.append(currentItem);

currentItem = document.createElement("li");
currentItem.textContent = "Address: Asgard";
contactList.append(currentItem);

contactBox.append(contactList);
contactDiv.append(contactBox);

export { contactDiv };
