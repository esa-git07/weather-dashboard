const apiKey = "8ee64055a63d7d74eeacd19516de9f6d";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const clothing = document.getElementById("clothing");
const weatherIcon = document.getElementById("weatherIcon");
const errorMessage = document.getElementById("errorMessage");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {

    const city = cityInput.value.trim();

    if(city === "") {
        errorMessage.textContent = "Please enter a city.";
        weatherCard.classList.add("hidden");
        return;
    }

    errorMessage.textContent = "";

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        searchBtn.disabled = true;
searchBtn.textContent = "Loading...";

        weatherCard.classList.add("loading");

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found.");
        }

        const data = await response.json();

        displayWeather(data);

    }
    

    catch(error){

        weatherCard.classList.add("hidden");
        errorMessage.textContent = error.message;

    }

    finally{

       searchBtn.disabled = false;
searchBtn.textContent = "Search";
weatherCard.classList.remove("loading");

    }
    function displayWeather(data) {

    cityName.textContent = data.name;

    temperature.textContent = `${Math.round(data.main.temp)}°C`;

    description.textContent =
        `☁ ${data.weather[0].description}`;

    humidity.textContent =
        `💧 Humidity: ${data.main.humidity}%`;

    wind.textContent =
        `🌬 Wind Speed: ${data.wind.speed} m/s`;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    weatherIcon.alt =
        data.weather[0].description;

    const temp = data.main.temp;

    if (temp < 15) {

        clothing.textContent =
            "🧥 Layer up! A warm jacket and scarf are recommended.";

    }

    else if (temp <= 25) {

        clothing.textContent =
            "👕 Pleasant weather! A T-shirt and jeans are perfect.";

    }

    else {

        clothing.textContent =
            "🕶 It's hot! Wear light clothes and stay hydrated.";

    }
const weather = data.weather[0].main.toLowerCase();

if (weather.includes("clear")) {
    document.body.style.background =
        "linear-gradient(to right, #f9d423, #ff4e50)";
}
else if (weather.includes("cloud")) {
    document.body.style.background =
        "linear-gradient(to right, #bdc3c7, #2c3e50)";
}
else if (weather.includes("rain") || weather.includes("drizzle")) {
    document.body.style.background =
        "linear-gradient(to right, #4b79a1, #283e51)";
}
else if (weather.includes("snow")) {
    document.body.style.background =
        "linear-gradient(to right, #83a4d4, #b6fbff)";
}
else if (
    weather.includes("mist") ||
    weather.includes("fog") ||
    weather.includes("haze")
) {
    document.body.style.background =
        "linear-gradient(to right, #757f9a, #d7dde8)";
}
else {
    document.body.style.background =
        "linear-gradient(to right, #4facfe, #00f2fe)";
}
    weatherCard.classList.remove("hidden");

}

}