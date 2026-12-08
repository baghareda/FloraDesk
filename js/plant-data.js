export let plants = [];
export let nameRegex = /^[A-Za-zÀ-ÿ ]{2,30}$/;
export let scientificNameRegex = /^[A-Za-zÀ-ÿ -]{2,20}$/;
export let stockRegex = /^\d{1,4}$/;
export let priceRegex = /^\d{1,4}(\.\d{1,4})?$/;
export async function loadplants() {

    let savedpalnts = localStorage.getItem("plants");
    if (savedpalnts) {
        plants = JSON.parse(savedpalnts);
    } else {
        let response = await fetch("data.json");
        plants = await response.json();
        localStorage.setItem("plants", JSON.stringify(plants));
    }
    console.log(plants);
}