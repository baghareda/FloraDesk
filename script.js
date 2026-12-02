let plants = [];
async function loadplants() {
    let savedpalnts = localStorage.getItem("plants")
    if (savedpalnts){
        plants = JSON.parse(savedpalnts);
    } else {
        let response = await fetch("data.json");
        plants = await response.json();
        localStorage.setItem("plants", JSON.stringify(plants));
    }
    console.log(plants)
}
loadplants().then(function() {
    displayplanets();
});

let plantscontainer = document.getElementById("plants-container")

function displayplanets() {
    plantscontainer.innerHTML = "";
    for (let plant of plants){
        let plantcard = document.createElement("div")
        let plantimage = document.createElement("img")
        let plantname = document.createElement("h3")
        let plantscientificname = document.createElement("p")
        let plantcategory = document.createElement("p")
        let plantquantity = document.createElement("p")
        let plantprice = document.createElement("p")
        let plantexposure = document.createElement("p")
        let editbutton = document.createElement("button")
        let deletebutton = document.createElement("button")
        let plantbuttons = document.createElement("div")

        plantbuttons.classList.add(
            "flex",
            "gap-3",
            "mt-5"
        )

        plantcard.classList.add(
            "bg-[#fefae0]",
            "border",
            "border-gray-200",
            "rounded-xl",
            "p-4",
            "shadow-lg"
        )

        plantimage.src = plant.image;

        plantimage.classList.add(
            "w-full",
            "h-48",
            "object-cover",
            "rounded-lg"
        )
        plantimage.alt = plant.scientificName;
        plantcard.appendChild(plantimage);

        plantname.textContent = plant.name
        plantname.classList.add(
            "text-xl",
            "text-green-900",
            "p-4"
        )
        plantcard.appendChild(plantname);

        plantscientificname.textContent = plant.scientificName
        plantscientificname.classList.add(
            "text-gray-500",
            "italic",
            "px-4",
            "mt-1"
        )
        plantcard.appendChild(plantscientificname)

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
        )
        plantcategory.textContent = plant.category
        plantcard.appendChild(plantcategory)
        
        plantquantity.textContent = `Stock: ${plant.quantity} plants`
        plantprice.textContent = `${plant.price} DH`
        plantexposure.textContent = `Exposure: ${plant.exposition}`
        editbutton.textContent = "Edit"
        deletebutton.textContent = "Delete"

        plantquantity.classList.add(
            "mt-4",
            "text-gray-700",
            "font-medium"
        )
        plantcard.appendChild(plantquantity)

        plantprice.classList.add(
            "font-bold",
            "text-green-900",
            "mt-4"
        )
        plantcard.appendChild(plantprice)

        plantexposure.classList.add(
            "text-gray-500",
            "mt-2"
        )
        plantcard.appendChild(plantexposure)

        editbutton.classList.add(
            "bg-green-700",
            "text-white",
            "rounded-lg",
            "p-2",
            "flex-1",
            "cursor-pointer",
            "hover:bg-green-900"
        )

        deletebutton.classList.add(
            "bg-red-500",
            "text-white",
            "rounded-lg",
            "p-2",
            "flex-1",
            "cursor-pointer",
            "hover:bg-red-800"
        )

        plantbuttons.appendChild(editbutton)
        plantbuttons.appendChild(deletebutton)
        plantcard.appendChild(plantbuttons)

        plantscontainer.appendChild(plantcard)
    }
}