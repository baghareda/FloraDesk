import { plants } from "./plant-data.js";
import { statistics } from "./dashbord.js";

let plantscontainer = document.getElementById("plants-container");
let searchbar = document.getElementById("plant-search");
let categoryfilter = document.getElementById("category-filter");
let sortplants = document.getElementById("sort-plants");
let addplantpopup = document.getElementById("add-plant-popup");
let addplantform = document.getElementById("add-plant-infos");

function updateplanets() {
    let filtredplants = [];
    let search = searchbar.value.toLowerCase();
    let category = categoryfilter.value;

    for (let plant of plants) {
        if ((plant.name.toLowerCase().includes(search) ||
        plant.scientificName.toLowerCase().includes(search)) &&
        (category == "all" || plant.category == category))
        {
            filtredplants.push(plant);
        }
    }

    if (sortplants.value == "name-asc") {
        filtredplants.sort(function(a, b) {

            let nameA = a.name.toLowerCase();
            let nameB = b.name.toLowerCase();
            if (nameA > nameB) return 1;
            if (nameA < nameB) return -1;
            return 0;
        });
    }

    if (sortplants.value == "name-desc") {
        filtredplants.sort(function(a, b) {
            let nameA = a.name.toLowerCase();
            let nameB = b.name.toLowerCase();

            if (nameA > nameB) return -1;
            if (nameA < nameB) return 1;
            return 0;
        });
    }

    if (sortplants.value == "price-asc") {
        filtredplants.sort(function(a, b) {
            if (a.price > b.price) return 1;
            if (a.price < b.price) return -1;
            return 0;
        });
    }

    if (sortplants.value == "price-desc") {
        filtredplants.sort(function(a, b) {
            if (a.price > b.price) return -1;
            if (a.price < b.price) return 1;
            return 0;
        });
    }

    if (sortplants.value == "stock-asc") {
        filtredplants.sort(function(a, b) {
            if (a.quantity > b.quantity) return 1;
            if (a.quantity < b.quantity) return -1;
            return 0;
        });
    }
    displayplanets(filtredplants);
}

categoryfilter.addEventListener("change", updateplanets);
sortplants.addEventListener("change", updateplanets);
searchbar.addEventListener("input", updateplanets);

export function displayplanets(list = plants) {
    plantscontainer.innerHTML = "";

    for (let plant of list) {
        let plantcard = document.createElement("div");
        let plantimage = document.createElement("img");
        let plantname = document.createElement("h3");
        let plantscientificname = document.createElement("p");
        let plantcategory = document.createElement("p");
        let plantquantity = document.createElement("p");
        let plantprice = document.createElement("p");
        let plantexposure = document.createElement("p");
        let editbutton = document.createElement("button");
        let deletebutton = document.createElement("button");
        let plantbuttons = document.createElement("div");

        plantbuttons.classList.add(
            "flex",
            "gap-3",
            "mt-5"
        );

        plantcard.classList.add(
            "bg-[#fefae0]",
            "border",
            "border-gray-200",
            "rounded-xl",
            "p-4",
            "shadow-lg"
        );

        plantimage.src = plant.image;
        plantimage.classList.add(
            "w-full",
            "h-48",
            "object-cover",
            "rounded-lg"
        );
        plantimage.alt = plant.scientificName;
        plantcard.appendChild(plantimage);


        plantname.textContent = plant.name;
        plantname.classList.add(
            "text-xl",
            "text-green-900",
            "p-4"
        );
        plantcard.appendChild(plantname);

        plantscientificname.textContent = plant.scientificName;
        plantscientificname.classList.add(
            "text-gray-500",
            "italic",
            "px-4",
            "mt-1"
        );
        plantcard.appendChild(plantscientificname);

        plantcategory.classList.add(
            "inline-block",
            "bg-green-100",
            "text-green-800",
            "text-sm",
            "font-semibold",
            "rounded-full",
            "px-3",
            "py-1",
            "mt-3",
            "mx-4"
        );

        plantcategory.textContent = plant.category;
        plantcard.appendChild(plantcategory);


        plantquantity.textContent = `Stock: ${plant.quantity} plants`;
        plantprice.textContent = `${plant.price} DH`;
        plantexposure.textContent = `Exposure: ${plant.exposition}`;

        editbutton.textContent = "Edit";
        deletebutton.textContent = "Delete";

        editbutton.dataset.id = plant.id;
        editbutton.addEventListener("click", function() {

            addplantform.dataset.id = plant.id;
            addplantpopup.classList.remove("hidden");

            document.getElementById("new-plant-name").value = plant.name;
            document.getElementById("new-scientific-name").value = plant.scientificName;
            document.getElementById("new-plant-category").value = plant.category;
            document.getElementById("new-plant-stock").value = plant.quantity;
            document.getElementById("new-plant-price").value = plant.price;
            document.getElementById("new-plant-exposure").value = plant.exposition;
            document.getElementById("new-plant-watering").value = plant.watering;
        });

        deletebutton.addEventListener("click", function() {
            plants.splice(plants.indexOf(plant), 1);
            localStorage.setItem("plants", JSON.stringify(plants));

            displayplanets();
            statistics();
        });

        plantquantity.classList.add(
            "mt-4",
            "text-gray-700",
            "font-medium"
        );
        plantcard.appendChild(plantquantity);

        plantprice.classList.add(
            "font-bold",
            "text-green-900",
            "mt-4"
        );

        plantcard.appendChild(plantprice);

        plantexposure.classList.add(
            "text-gray-500",
            "mt-2"
        );

        plantcard.appendChild(plantexposure);

        editbutton.classList.add(
            "bg-green-700",
            "text-white",
            "rounded-lg",
            "p-2",
            "flex-1",
            "cursor-pointer",
            "hover:bg-green-900"
        );

        deletebutton.classList.add(
            "bg-red-500",
            "text-white",
            "rounded-lg",
            "p-2",
            "flex-1",
            "cursor-pointer",
            "hover:bg-red-800"
        );

        plantbuttons.appendChild(editbutton);
        plantbuttons.appendChild(deletebutton);
        plantcard.appendChild(plantbuttons);
        plantscontainer.appendChild(plantcard);
    }
}