const API_KEY = '0c831fcec65d0cd0c10b3414f4be4fad'; // Temp use, baad mein .env mein daalo
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const currentLocBtn = document.getElementById('currentLocBtn');
const weatherInfo = document.getElementById('weatherInfo');

// BETTER ERROR HANDLING
async function fetchWeather(city) {
    const cleanCity = city.trim();
    if (!cleanCity) {
        weatherInfo.innerHTML = '<p style="color:red;">City name enter karo!</p>';
        return;
    }
    
    console.log('🔍 Searching:', cleanCity); // DEBUG
    
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cleanCity}&appid=${API_KEY}&units=metric`
        );
        
        const data = await response.json();
        
        // DETAILED ERROR CHECKING
        if (data.cod === 401) {
            throw new Error('❌ Invalid API key - Dashboard check karo');
        }
        if (data.cod === 404) {
            throw new Error(`❌ City "${cleanCity}" not found - "London", "Delhi" try karo`);
        }
        if (data.cod !== 200) {
            throw new Error(`❌ API Error: ${data.message}`);
        }
        
        displayWeather(data);
    } catch (error) {
        console.error('Full Error:', error);
        weatherInfo.innerHTML = `<p style="color:red; font-size:18px;">${error.message}</p>`;
    }
}

function displayWeather(data) {
    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherInfo.innerHTML = `
        <div style="text-align:center;">
            <h2 style="color:#2c3e50;">${data.name}, ${data.sys.country}</h2>
            <img src="${iconUrl}" alt="Weather" style="width:100px;">
            <h1 style="color:#3498db; font-size:3em;">${Math.round(data.main.temp)}°C</h1>
            <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
            <p><strong>Wind:</strong> ${data.wind.speed} m/s</p>
            <p><strong>Condition:</strong> ${data.weather[0].description}</p>
        </div>
    `;
}

// EVENT LISTENERS
searchBtn.addEventListener('click', () => fetchWeather(cityInput.value));
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchWeather(cityInput.value);
});

currentLocBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                try {
                    const response = await fetch(
                        `https://api.openweathermap.org/data/2.5/weather?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&appid=${API_KEY}&units=metric`
                    );
                    const data = await response.json();
                    displayWeather(data);
                } catch (error) {
                    weatherInfo.innerHTML = '<p style="color:red;">Location error!</p>';
                }
            },
            () => weatherInfo.innerHTML = '<p style="color:red;">Location access denied!</p>'
        );
    }
});
