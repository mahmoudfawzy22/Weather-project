import { getImageWithWeatherCode } from "../images";

class DailyView {
  _data;
  _parentElement = document.querySelector(".daily__list");

  _clear() {
    this._parentElement.innerHTML = "";
  }

  _generateMarkup(day, icon, temp) {
    return `            
      <div class="daily__item">
        <p class="daily__day">${day}</p>
        <div class="daily__icon">
          <img
            src="${icon}"
            alt="Weather icon"
            width="60"
            height="60"
          />
        </div>
        <div class="daily__temp">
          <p class="daily__temp--high">${temp.max}°</p>
          <p class="daily__temp--low">${temp.min}°</p>
        </div>
      </div>`;
  }

  _render(data) {
    this._data = data.daily;
    this._clear();

    this._data.time.forEach((t, i) => {
      const dayName = new Date(t).toLocaleDateString("en-US", {
        weekday: "short",
      });

      const temp = {
        max: Math.round(this._data.temperature_2m_max[i]),
        min: Math.round(this._data.temperature_2m_min[i]),
      };

      const icon = getImageWithWeatherCode(this._data.weather_code[i]).icon;

      const markup = this._generateMarkup(dayName, icon, temp);
      this._parentElement.insertAdjacentHTML("beforeend", markup);
    });
  }
}

export default new DailyView();
