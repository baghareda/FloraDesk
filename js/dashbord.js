import { plants } from "./plant-data.js";

export function statistics() {

    let varieties = plants.length;
    let units = 0;
    let value = 0;
    let low_stock = 0;

    for (let plant of plants) {

        units += plant.quantity;
        let total = plant.quantity * plant.price;
        value += total;

        if (plant.quantity <= 5) {
            low_stock++;
        }
    }

    document.getElementById("varieties").textContent = varieties;
    document.getElementById("units").textContent = units;
    document.getElementById("value").textContent = value + "DH";
    document.getElementById("low-stock").textContent = low_stock;
}