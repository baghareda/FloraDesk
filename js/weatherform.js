import { searchWeather } from "./weather.js";

document.getElementById("weather-form").addEventListener("submit", function(event) {

    event.preventDefault();
    const city = document.getElementById("city-input").value;
    searchWeather(city);
});