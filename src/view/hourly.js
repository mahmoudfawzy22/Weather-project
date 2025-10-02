import { getImageWithWeatherCode } from "./../images.js";

class Hourly {
  _data;
  _parentElement = document.querySelector(".hourly__list");
  _select = document.querySelector(".hourly__select");
  _days = {};

  _clear() {
    this._parentElement.innerHTML = "";
  }

  _getHours(timeStr) {
    const date = new Date(timeStr);
    let hours = date.getHours();
    const hourlyFormat = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours} ${hourlyFormat}`;
  }

  _groupWeatherByDay(time, temps, codes) {
    this._days = {};
    time.forEach((t, i) => {
      const dayName = new Date(t).toLocaleDateString("en-US", {
        weekday: "long",
      });

      if (!this._days[dayName]) {
        this._days[dayName] = {
          dayName,
          hours: [],
          temps: [],
          icons: [],
          times: [],
        };
      }

      this._days[dayName].hours.push(this._getHours(t));
      this._days[dayName].temps.push(temps[i]);
      this._days[dayName].icons.push(getImageWithWeatherCode(codes[i]));
      this._days[dayName].times.push(t);
    });

    return this._days;
  }

  _generateMarkup(hour, temp, icon) {
    return `
      <div class="hourly__item">
        <div class="hourly__time">
          <div class="hourly__time-icon">
            <img src="${icon.icon}" alt="Weather" width="40" height="40" />
          </div>
          <p class="hourly__time-value">${hour}</p>
        </div>
        <p class="hourly__temp">${temp}°</p>
      </div>`;
  }

  _renderDay(dayName) {
    this._clear();

    const dayData = this._days[dayName];
    if (!dayData) {
      this._parentElement.insertAdjacentHTML(
        "beforeend",
        `<p>No data found for ${dayName}</p>`
      );
      return;
    }

    const markup = dayData.hours
      .slice(0, 8)
      .map((h, i) =>
        this._generateMarkup(h, dayData.temps[i], dayData.icons[i])
      )
      .join("");
    this._parentElement.insertAdjacentHTML("beforeend", markup);
  }

  _render(data) {
    this._data = data;
    this._days = this._groupWeatherByDay(
      data.hourly.time,
      data.hourly.temperature_2m,
      data.hourly.weather_code
    );

    const todayName = new Date(data.current.time).toLocaleDateString("en-US", {
      weekday: "long",
    });

    this._select.value = todayName;

    const placeholder = this._select.querySelector('option[value="_"]');
    if (placeholder) placeholder.remove();

    this._renderDay(todayName);
    this._select.addEventListener("change", (e) => {
      this._renderDay(e.target.value);
    });
  }
}

export default new Hourly();
