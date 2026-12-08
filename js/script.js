import { loadplants } from "./plant-data.js";
import { displayplanets } from "./plantlist.js";
import { statistics } from "./dashbord.js";
import "./plantform.js";
import "./weatherform.js";

loadplants().then(function() {
    displayplanets();
    statistics();
});