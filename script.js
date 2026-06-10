// 2. GRAB HTML ELEMENTS
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherResult = document.getElementById('weather-result');

const cityName = document.getElementById('city-name');
const tempDisplay = document.getElementById('temp');
const descDisplay = document.getElementById('description');
const humidityDisplay = document.getElementById('humidity');
const windDisplay = document.getElementById('wind');
const weatherIcon = document.getElementById('weather-icon');

// 3. THE MAIN FUNCTION: Fetching data from the API
async function getWeather(city) {
    // The URL we use to ask OpenWeatherMap for data
    // 'units=metric' ensures we get Celsius instead of Kelvin
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        // "await" tells JS to wait until the server responds
        const response = await fetch(url);
        
        // Check if the city was found (status 200 is OK, 404 is Not Found)
        if (!response.ok) {
            throw new Error("City not found");
        }

        // Convert the raw response into a JSON object we can actually read
        const data = await response.json();

        // Now we update our HTML with the data from the API
        displayWeather(data);

    } catch (error) {
        alert(error.message);
        weatherResult.classList.add('hidden');
    }
}

// 4. UI FUNCTION: Putting the data on the screen
function displayWeather(data) {
    // Update Text
    cityName.innerText = `${data.name}, ${data.sys.country}`;
    tempDisplay.innerText = `${Math.round(data.main.temp)}°C`;
    descDisplay.innerText = data.weather[0].description;
    humidityDisplay.innerText = `${data.main.humidity}%`;
    windDisplay.innerText = `${data.wind.speed} km/h`;

    // Update the Icon
    // OpenWeatherMap gives us an icon code (like '01d'). We plug it into their image URL.
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    // Show the result card with a nice fade-in
    weatherResult.classList.remove('hidden');
}

// 5. EVENT LISTENER: When button is clicked
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        alert("Please enter a city name!");
    }
});

// Allow pressing "Enter" key to search as well
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});
