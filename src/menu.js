// create menu div
let menuDiv = document.createElement("div");
menuDiv.id = "menu";

// create menu box
let menuBox = document.createElement("div");
menuBox.classList.add("rectangle");
let menuHead = document.createElement("h2");
menuHead.textContent = "Menu";
menuBox.append(menuHead);
menuDiv.append(menuBox);

// create menu list
//mains
let menuSectionHead = document.createElement("h3");

menuSectionHead.textContent = "Mains";
let currentSection = document.createElement("ul");

let currentItem = document.createElement("li");
currentItem.textContent = "Steak";
currentSection.append(currentItem);

currentItem = document.createElement("li");
currentItem.textContent = "Chicken";
currentSection.append(currentItem);

currentItem = document.createElement("li");
currentItem.textContent = "Salad";
currentSection.append(currentItem);

menuBox.append(menuSectionHead);
menuBox.append(currentSection);

// Sides

menuSectionHead = document.createElement("h3");

menuSectionHead.textContent = "Sides";
currentSection = document.createElement("ul");

currentItem = document.createElement("li");
currentItem.textContent = "Fries";
currentSection.append(currentItem);

currentItem = document.createElement("li");
currentItem.textContent = "Garlic Bread";
currentSection.append(currentItem);

currentItem = document.createElement("li");
currentItem.textContent = "Mozzarella Sticks";
currentSection.append(currentItem);

menuBox.append(menuSectionHead);
menuBox.append(currentSection);

// Drinks

menuSectionHead = document.createElement("h3");

menuSectionHead.textContent = "Drinks";
currentSection = document.createElement("ul");

currentItem = document.createElement("li");
currentItem.textContent = "Mead";
currentSection.append(currentItem);

currentItem = document.createElement("li");
currentItem.textContent = "Coke";
currentSection.append(currentItem);

currentItem = document.createElement("li");
currentItem.textContent = "Water";
currentSection.append(currentItem);

menuBox.append(menuSectionHead);
menuBox.append(currentSection);


// add everything
menuDiv.append(menuBox);
export { menuDiv };
