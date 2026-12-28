// ASk the user for the season and plant type.
// Convert both answers to lowercase so capitalisation does not affect the comparisons.
let season = prompt("Is it summer or Winter?").toLowerCase();
let plantType = prompt("Are you growing a flower or vegetable?").toLowerCase();

// Creat an empty string to store the gardening advice.
// Both seasonal and plant-specific advice will be added here.
let advice = "";

// Check the season entered by the user and add suitable advice. 
// Display a default message if the season is not recognised.
if (season === "summer") {
    advice += "Water your plants regularly and provide some shade.\n";
    advice += "Try growing sunflowers, tomatoes, or peppers in summer.\n";
} else if (season === "winter") {
    advice += "Protect your plants from frost with covers.\n";
    advice += "Try growing spinach, kale or carrots in winter.\n";
} else {
    advice += "No advice for this season.\n";
}

// Check the plant type and append relevant advice using +=. This keeps seasonal advice already stored in the string.
if (plantType === "flower") {
    advice += "Use fertiliser to encourage blooms.";
} else if (plantType === "vegetable") {
    advice += "Keep an eye out for pests!";
} else {
    advice += "No advice for this type of plant.";
}

// Display the combined gardening advice in the browser console. 
console.log(advice);

// TODO: Examples of possible features to add:

// - Refactor the code into functions for better readability and modularity.
// - Store advice in an object for multiple plants and seasons.