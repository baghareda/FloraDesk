# FloraDesk 🌱

FloraDesk is a simple nursery management dashboard built to make it easier to manage plants and keep track of stock. It also includes a weather section that displays current weather information for a selected city and gives basic plant care advice.

The project was built using HTML, Tailwind CSS and JavaScript.

## Features

### Dashboard
- View the total number of plant varieties.
- See the total quantity of plants in stock.
- Calculate the total value of the inventory.
- Track plants with low stock.

### Plant Management
- Display plants from a JSON file.
- Add new plants to the inventory.
- Edit existing plant information.
- Delete plants.
- Automatically use the project logo as the image for newly added plants when no image is provided.
- Save inventory changes using Local Storage.

### Search, Filter and Sort
- Search plants by their common or scientific name.
- Filter plants by category.
- Sort plants by name, price or stock quantity.

### Weather
- Search for a city to get its current weather.
- Display the temperature, wind speed and precipitation.
- Show a description of the current weather.
- Display basic plant care advice based on weather conditions.
- Handle loading states and errors when searching for a city.

Weather information is provided by the [Open-Meteo API](https://open-meteo.com/).

## Technologies Used

- HTML5
- Tailwind CSS
- JavaScript (Vanilla JS)
- JSON
- Local Storage
- Open-Meteo API
- Git and GitHub

## Getting Started

### Requirements

You only need:
- A web browser.
- Visual Studio Code or another code editor.
- Live Server (recommended).

### Installation

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Open the project folder in your code editor.

3. Start the project using Live Server.

4. Open the local URL provided by Live Server in your browser.

**Note:** Since the project uses JavaScript modules and fetch requests to load `data.json`, it should be opened through a local server rather than directly through the HTML file.

## Project Structure

```text
FloraDesk/
│
├── index.html
├── script.js
├── weather.js
├── data.json
│
└── images/
    └── logo.png
```

*The structure above shows the main project files. The images folder may contain additional images.*

## Data Storage

The initial plant information is stored in `data.json`.

Local Storage is used to keep changes made to the inventory, so added, edited and deleted plants remain available when the page is reopened in the same browser.

## Weather API

FloraDesk uses two Open-Meteo services:

- Geocoding API: finds a city's coordinates from its name.
- Forecast API: retrieves the current weather using those coordinates.

No API key is required.

## Project Goal

The goal of FloraDesk is to practice JavaScript and DOM manipulation by building a practical application. It brings plant inventory management and basic weather information together in one dashboard.

---

**FloraDesk — Manage your plants, keep an eye on your stock, and stay updated with the weather.**