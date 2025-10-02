import { getImageWithWeatherCode } from "../images";
class CurrentView {
  _data;
  _parentElement = document.querySelector(".current");

  _clear() {
    this._parentElement.innerHTML = "";
  }
  _getIcon(code) {
    const icon = getImageWithWeatherCode(code);
    return icon;
  }

  _generateMarkup() {
    const icon = this._getIcon(this._data.current.weather_code);
    const html = `<div class="current__weather">
        <div class="current__location">
            <h2 class="current__location-city">${this._data.city}, ${
      this._data.country
    }</h2>
            <p class="current__location-date">${this._data.date}</p>
        </div>
        <div class="current__temp">
            <img
            src="${icon.icon}"
            alt="${icon.label}"
            class="current__temp-icon"
            width="320"
            height="320"
            />
            <p class="current__temp-value"><span>${Math.round(
              this._data.current.temperature_2m
            )}</span>°</p>
        </div>
        </div>

        <div class="current-details">
        <div id="feelLike" class="current-details__item block">
            <p class="current-details__item-title">Feels like</p>
            <p class="current-details__item-value">${Math.round(
              this._data.current.apparent_temperature
            )}°</p>
        </div>
        <div id="humidity" class="current-details__item block">
            <p class="current-details__item-title">Humidity</p>
            <p class="current-details__item-value">${Math.round(
              this._data.current.relative_humidity_2m
            )}%</p>
        </div>
        <div id="wind" class="current-details__item block">
            <p class="current-details__item-title">Wind</p>
            <p class="current-details__item-value">${Math.round(
              3.6 * this._data.current.wind_speed_10m
            )} km/h</p>
        </div>
        <div id="precipitation" class="current-details__item block">
            <p class="current-details__item-title">Precipitation</p>
            <p class="current-details__item-value">${
              this._data.current.precipitation
            } mm</p>
        </div>
        </div>`;
    return html;
  }

  _render(data) {
    this._data = data;
    const markup = this._generateMarkup();
    this._clear();
    this._parentElement.insertAdjacentHTML("afterbegin", markup);
  }
}

export default new CurrentView();
