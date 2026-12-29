// searchCity : tar imåt 
//
//
//
//
//
//


// hämtar stadens koordinater
async function getCity(city) {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=sv&format=json`
);
    if (!response.ok) {
        throw new Error("API-anropet misslyckades");
}
    const data = await response.json();
    
    console.log('stadens information:',data); // vfr ska jag skriva den på console

    if (!data.results || data.results.length === 0){
        throw new Error('stafen hittades inte');
    }
    return data.results[0]

    
}

// hämtar väderinformation
async function getWeather(latitude, longitude) {
    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,wind_speed_10m_max&timezone=auto&forecast_days=7`    );
    if (!response.ok) {
    throw new Error("API-anropet misslyckades");
}
    const data = await response.json();
    console.log('vaderinformation:',data);
    return data;

    
}

// visar väderingformationen i html
function showWeather(weather) {
    document.getElementById("vadret").textContent =
        `Temperatur: ${weather.temperature_2m} °C`;

    document.getElementById("vind").textContent =
        `Vind: ${weather.wind_speed_10m} km/h`;

    document.getElementById("luftfuktig").textContent =
        `Luftfuktighet: ${weather.relative_humidity_2m} %`;

    document.getElementById("Upplevd_temperatur").textContent =
        `Upplevd temperatur: ${weather.apparent_temperature} °C`;
}

// hanterar användarens sökning
async function searchCity() {
    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Ange en stad!");
        return;
    }
    try {
        const cityData = await getCity(city);
        const weather = await getWeather(
            cityData.latitude,
            cityData.longitude
        );
        document.getElementById("city-name").textContent =
            cityData.name;
        showWeather(weather.current);
        showWeeklyWeather(weather.daily);
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
    console.log("Användaren sökte efter:", city);
}


function formatDate(date) {

    const day = new Date(date + "T12:00:00");

    return day.toLocaleDateString("sv-SE", {
        weekday: "long",
        day: "numeric",
        month: "short"
    });
}

function showWeeklyWeather(daily){
    const container = document.getElementById('weekly-weather');
    container.innerHTML = '';
    
    for (let i = 0; i < daily.time.length; i++){
        const day = document.createElement('div');
        day.className = 'weather-card';
        day.innerHTML = 
        `
            <h3>
            ${i === 0 ? "Idag" : formatDate(daily.time[i])}
            </h3>
            <p>Max: ${daily.temperature_2m_max[i]}</p>
            <p>Min: ${daily.temperature_2m_min[i]}</p>
            <p>Vind: ${daily.wind_speed_10m_max[i]}</p>
        `
        container.appendChild(day);
    }
}
// lysnar efter Klick på sökknappen
document.getElementById("search-btn")
    .addEventListener("click", searchCity);