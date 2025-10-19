const apiKey = '8db2bdbd20b5f669e97152f3388559d7';

function toggleDarkMode() {
  document.body.classList.toggle('dark');
  document.querySelectorAll('.weather-card, .forecast-card').forEach(el => el.classList.toggle('dark'));
}

async function getWeather(city = null, lat = null, lon = null) {
  let url, forecastUrl;

  if (lat !== null && lon !== null) {
    url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=km`;
    forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=km`;
  } else {
    if (!city) city = document.getElementById('cityInput').value.trim();
    if (!city) return;
    url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=km`;
    forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=km`;
  }

  try {
    const [weatherRes, forecastRes] = await Promise.all([
      fetch(url), fetch(forecastUrl)
    ]);

    const weatherData = await weatherRes.json();
    const forecastData = await forecastRes.json();

    if (weatherData.cod !== 200) {
      document.getElementById('weatherResult').innerHTML = `<p>កំហុស៖ ${weatherData.message}</p>`;
      return;
    }

    // Weather
    const weatherHTML = `
      <h2>${weatherData.name}, ${weatherData.sys.country}</h2>
      <img src="https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png" />
      <p><strong>សភាពអាកាសធាតុ:</strong> ${weatherData.weather[0].description}</p>
      <p><strong>សីតុណ្ហភាព:</strong> ${weatherData.main.temp} °C</p>
      <p><strong>សំណើម:</strong> ${weatherData.main.humidity}%</p>
      <p><strong>ល្បឿនខ្យល់:</strong> ${weatherData.wind.speed} m/s</p>
    `;
    document.getElementById('weatherResult').innerHTML = weatherHTML;

    // Forecast
    let forecastHTML = '<h3>ព្យាករណ៍ ៣ ថ្ងៃ:</h3>';
    const days = forecastData.list.filter((item, index) => index % 8 === 0).slice(0, 3);
    days.forEach(day => {
      const date = new Date(day.dt_txt).toLocaleDateString('km-KH');
      forecastHTML += `
        <div style="margin-top:10px;">
          <strong>${date}</strong>
          <p>${day.weather[0].description}, ${day.main.temp} °C</p>
        </div>
      `;
    });
    document.getElementById('forecast').innerHTML = forecastHTML;

    const latFromData = weatherData.coord.lat;
    const lonFromData = weatherData.coord.lon;

    updateMap(latFromData, lonFromData, weatherData.name);

  } catch (error) {
    console.error("កំហុស:", error);
    document.getElementById('weatherResult').innerHTML = `<p>បញ្ហាក្នុងការទាញយកទិន្នន័យ។</p>`;
  }
}

// Auto location
function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      getWeather(null, lat, lon);
    }, () => {
      alert("មិនអាចទាញយកទីតាំងបានទេ។");
    });
  } else {
    alert("កម្មវិធីរបស់អ្នកមិនគាំទ្រការទាញយកទីតាំងទេ។");
  }
}

// Global map reference
let myMap = null;
let marker = null;

function updateMap(lat, lon, label = '') {
  if (!myMap) {
    myMap = L.map('map').setView([lat, lon], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(myMap);

    // Allow user to click on the map to get weather
    myMap.on('click', function (e) {
      const clickedLat = e.latlng.lat;
      const clickedLon = e.latlng.lng;
      getWeather(null, clickedLat, clickedLon);
    });
  } else {
    myMap.setView([lat, lon], 10);
  }

  // Update or add marker
  if (marker) {
    marker.setLatLng([lat, lon]).setPopupContent(label).openPopup();
  } else {
    marker = L.marker([lat, lon]).addTo(myMap).bindPopup(label).openPopup();
  }
  const overlay = document.getElementById('background‑overlay');
const condition = weatherData.weather[0].main.toLowerCase(); // e.g. "Rain", "Clouds"
overlay.className = ''; // clear previous
if (condition.includes('rain')) {
  overlay.classList.add('rainy');
} else if (condition.includes('cloud')) {
  overlay.classList.add('cloudy');
} else if (condition.includes('sun') || condition.includes('clear')) {
  overlay.classList.add('sunny');
} else {
  overlay.classList.add('defaultBackground');
}

}

