import {
    plants,
    nameRegex,
    scientificNameRegex,
    stockRegex,
    priceRegex
} from "./plant-data.js";

import { displayplanets } from "./plantlist.js";
import { statistics } from "./dashbord.js";

let addplantbutton = document.getElementById("add-plant-button");
let addplantpopup = document.getElementById("add-plant-popup");
let closepopup = document.getElementById("close-popup");
let addplantform = document.getElementById("add-plant-infos");

addplantbutton.addEventListener("click", function() {
    addplantpopup.classList.remove("hidden");
});

closepopup.addEventListener("click", function() {
    addplantpopup.classList.add("hidden");
});

addplantform.addEventListener("submit", function(event) {
    event.preventDefault();

    let plantname = document.getElementById("new-plant-name").value;
    let scientificname = document.getElementById("new-scientific-name").value;
    let stock = document.getElementById("new-plant-stock").value;
    let price = document.getElementById("new-plant-price").value;

    if (!nameRegex.test(plantname)) {
        alert("Plant name must contain 2 to 30 letters only.");
        return;
    }

    if (!scientificNameRegex.test(scientificname)) {
        alert("Scientific name must contain 2 to 20 letters only.");
        return;
    }

    if (!stockRegex.test(stock)) {
        alert("Stock must be a positive whole number.")
        return;
    }

    if (!priceRegex.test(price)) {
        alert("Price must be a valid number.");
        return;
    }

    let newplant = {};

    newplant.id = "plt-" + Date.now();
    newplant.name = document.getElementById("new-plant-name").value;
    newplant.scientificName = document.getElementById("new-scientific-name").value;
    newplant.category = document.getElementById("new-plant-category").value;
    newplant.exposition = document.getElementById("new-plant-exposure").value;
    newplant.watering = document.getElementById("new-plant-watering").value;
    newplant.quantity = Number(document.getElementById("new-plant-stock").value);
    newplant.price = Number(document.getElementById("new-plant-price").value);
    newplant.image = "images/Green White Modern Minimal Plants Logo-2.png";

    if (addplantform.dataset.id) {
        for (let plant of plants) {
            if (plant.id == addplantform.dataset.id) {
                plant.name = newplant.name;
                plant.scientificName = newplant.scientificName;
                plant.category = newplant.category;
                plant.quantity = newplant.quantity;
                plant.price = newplant.price;
                plant.exposition = newplant.exposition;
                plant.watering = newplant.watering;
            }
        }
    } else {
        plants.push(newplant);
    }

    localStorage.setItem("plants", JSON.stringify(plants));
    displayplanets();
    statistics();

    addplantform.reset();
    delete addplantform.dataset.id;
    addplantpopup.classList.add("hidden");
});