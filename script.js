   // 1️⃣ Select DOM elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const errorMsg = document.getElementById("errorMsg");
const weatherDiv = document.getElementById("weather");

// Weather info fields
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

searchBtn.addEventListener("click", getweather);

async function getweather() {
    const city = cityInput.value.trim();

    if(city === "")
    {
        errorMsg.textContent = "Please enter a city name.";
        weatherDiv.classList.add("d-none");
        return;
    }

    try{
        const apiKey = 'f739e35af54fc2b99074c1efe9a3b206';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

        const response = await fetch(url);

        if(!response.ok)
        {
            throw new Error("City not Found");
        }

        const data = await response.json();

        cityName.textContent = data.name;
        temp.textContent = data.main.temp;
        desc.textContent = data.weather[0].description;
        humidity.textContent = data.main.humidity;
        wind.textContent = data.wind.speed;

        weatherDiv.classList.remove("d-none");
        errorMsg.textContent = "";
    }catch(error)
    {
        errorMsg.textContent = error.message;
        weatherDiv.classList.add("d-none");
    }
}