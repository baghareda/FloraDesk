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
loadplants();

let plantscontainer = document.getElementById("plants-container")

function displayplanets() {
    plantscontainer.innerHTML = "";
    for (let plant of plants){
        let plantcard = document.createElement("div")
        let plantimage = document.createElement("img")
        let plantname = document.createElement("h3")
        let plantscientificname = document.createElement("p")
        let plantcategory = document.createElement("p")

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
            "text-3xl",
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

        plantscontainer.appendChild(plantcard)
    }
}