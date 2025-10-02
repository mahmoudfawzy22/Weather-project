// Fetch JSON data from a URL
export const getJSON = async function (url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Can't get the data");

    const data = await res.json();
    return data;
  } catch (err) {
    console.error(err);
  }
};

// Get city/country name from current device coordinates
export async function getCityFromCoords() {
  try {
    const { latitude: lat, longitude: lon } = await getCurrentPosition();
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
    );
    const data = await res.json();
    return data || { city: "Unknown", countryName: "Unknown" };
  } catch (err) {
    console.error("Geocoding error:", err);
    return null;
  }
}

// Build Open-Meteo URL
// If lat/lon not passed, it uses device GPS
export const getURL = async function (lat = null, lon = null) {
  try {
    if (lat === null || lon === null) {
      const { latitude, longitude } = await getCurrentPosition();
      lat = latitude;
      lon = longitude;
    }

    return `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&timezone=auto&current=weather_code,temperature_2m,relative_humidity_2m,precipitation,apparent_temperature,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code`;
  } catch (err) {
    console.error("Error getting GPS:", err);
    return null;
  }
};

// Wrap navigator.geolocation in a promise
const getCurrentPosition = async function () {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject("Please open your GPS");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        resolve({ latitude, longitude });
      },
      (error) => reject(error.message)
    );
  });
};
export const getCoordsFromCity = async function (cityName) {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`
    );
    const data = await res.json();
    if (!data.results || data.results.length === 0)
      throw new Error("City not found");

    const { latitude, longitude, country, name } = data.results[0];
    return { latitude, longitude, city: name, countryName: country };
  } catch (err) {
    console.error("Error fetching coords for city:", err);
    return null;
  }
};
// Format date → e.g. "Monday, 20th Sep 2021"
export const dateFormatted = function (date, countryCode) {
  const options = {
    weekday: "long",
    month: "short",
    year: "numeric",
  };

  const newDate = new Date(date);

  const formatter = new Intl.DateTimeFormat(countryCode, options);
  const parts = formatter.formatToParts(newDate);

  const weekday = parts.find((p) => p.type === "weekday").value;
  const month = parts.find((p) => p.type === "month").value;
  const year = parts.find((p) => p.type === "year").value;

  const dayNum = newDate.getDate();
  const suffix = ((n) => {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return s[(v - 20) % 10] || s[v] || s[0];
  })(dayNum);

  const day = dayNum + suffix;

  return `${weekday}, ${day} ${month} ${year}`;
};
