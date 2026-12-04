
const weatherLoading = document.getElementById("weather-loading");
const weatherError = document.getElementById("weather-error");

export async function getCoordinates(city) {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`);

    const data = await res.json();

    if (!data.results || data.results.length === 0) {
        return null;
    }

    return data.results[0];
}

//latitiude and lonitude to chcek the x an yof the exact place

export async function getWeather(latitude, longitude) {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code`);

    const data = await res.json();

    return data.current;
}

function getWeatherDescription(code) {
    if (code === 0) {
        return "Clear sky";
    } else if (code >= 1 && code <= 3) {
        return "Cloudy";
    } else if (code === 45 || code === 48) {
        return "Fog";
    } else if (code >= 51 && code <= 67) {
        return "Drizzle or rain";
    } else if (code >= 71 && code <= 77) {
        return "Snow";
    } else if (code >= 80 && code <= 82) {
        return "Rain showers";
    } else if (code === 85 || code === 86) {
        return "Snow showers";
    } else if (code >= 95) {
        return "Thunderstorm";
    }

    return "Unknown weather";
}

export function showWeather(current, cityName) {
    document.getElementById("weather-city").textContent = cityName;

    document.getElementById("weather-temperature").textContent =
        current.temperature_2m + " °C";

    document.getElementById("weather-condition").textContent =
        getWeatherDescription(current.weather_code);

    document.getElementById("weather-wind").textContent =
        current.wind_speed_10m + " km/h";

    document.getElementById("weather-rain").textContent =
        current.precipitation + " mm";


    let advice = "";

    if (current.precipitation > 0) {
        advice = "Rain has been recorded. Check the soil before watering your plants.";
    } else if (current.temperature_2m > 30) {
        advice = "High temperature. Check soil moisture and water plants early in the morning if needed.";
    } else {
        advice = "Check the soil moisture before watering. Avoid watering if the soil is still wet.";
    }

    document.getElementById("weather-advice").textContent = advice;
}

export async function searchWeather(city) {
    weatherLoading.classList.remove("hidden");
    weatherError.classList.add("hidden");

    try {
        const place = await getCoordinates(city);

        if (!place) {
            weatherError.textContent = "City not found. Please try again.";
            weatherError.classList.remove("hidden");
            return;
        }

        const current = await getWeather(place.latitude, place.longitude);

        showWeather(current, place.name);

    } catch (error) {
        console.log(error);

        weatherError.textContent = "Unable to load weather. Check your connection.";
        weatherError.classList.remove("hidden");

    } finally {
        weatherLoading.classList.add("hidden");
    }
}