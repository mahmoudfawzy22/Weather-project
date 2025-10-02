const icons = {
  sunny: new URL("../assets/images/icon-sunny.webp", import.meta.url).href,
  cloudy: new URL("../assets/images/icon-storm.webp", import.meta.url).href,
  snow: new URL("../assets/images/icon-snow.webp", import.meta.url).href,
  retry: new URL("../assets/images/icon-retry.svg", import.meta.url).href,
  rain: new URL("../assets/images/icon-rain.webp", import.meta.url).href,
  partlyCloudy: new URL(
    "../assets/images/icon-partly-cloudy.webp",
    import.meta.url
  ).href,
  fog: new URL("../assets/images/icon-fog.webp", import.meta.url).href,
  error: new URL("../assets/images/icon-error.svg", import.meta.url).href,
};

const weatherMap = {
  0: { icon: icons.sunny, label: "Clear sky" },
  1: { icon: icons.sunny, label: "Mainly clear" },
  2: { icon: icons.partlyCloudy, label: "Partly cloudy" },
  3: { icon: icons.cloudy, label: "Overcast" },

  45: { icon: icons.fog, label: "Fog" },
  48: { icon: icons.fog, label: "Depositing rime fog" },

  51: { icon: icons.rain, label: "Light drizzle" },
  53: { icon: icons.rain, label: "Moderate drizzle" },
  55: { icon: icons.rain, label: "Dense drizzle" },

  56: { icon: icons.rain, label: "Freezing drizzle (light)" },
  57: { icon: icons.rain, label: "Freezing drizzle (dense)" },

  61: { icon: icons.rain, label: "Slight rain" },
  63: { icon: icons.rain, label: "Moderate rain" },
  65: { icon: icons.rain, label: "Heavy rain" },

  66: { icon: icons.rain, label: "Freezing rain (light)" },
  67: { icon: icons.rain, label: "Freezing rain (heavy)" },

  71: { icon: icons.snow, label: "Slight snow fall" },
  73: { icon: icons.snow, label: "Moderate snow fall" },
  75: { icon: icons.snow, label: "Heavy snow fall" },

  77: { icon: icons.snow, label: "Snow grains" },

  80: { icon: icons.rain, label: "Slight rain showers" },
  81: { icon: icons.rain, label: "Moderate rain showers" },
  82: { icon: icons.rain, label: "Violent rain showers" },

  85: { icon: icons.snow, label: "Slight snow showers" },
  86: { icon: icons.snow, label: "Heavy snow showers" },

  95: { icon: icons.rain, label: "Thunderstorm (slight or moderate)" },
  96: { icon: icons.rain, label: "Thunderstorm with slight hail" },
  99: { icon: icons.rain, label: "Thunderstorm with heavy hail" },
};

export const getImageWithWeatherCode = function (weatherCode) {
  return weatherMap[weatherCode];
};
