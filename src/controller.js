import {
  getCityFromCoords,
  getJSON,
  getURL,
  dateFormatted,
  getCoordsFromCity,
} from "./helper";
import searchView from "./view/searchView";
import currentView from "./view/currentView";
import hourly from "./view/hourly";
import dailyView from "./view/dailyView";

let appData;

const currentController = async function (query) {
  try {
    let url, data, cityInfo;

    if (query) {
      cityInfo = await getCoordsFromCity(query);
      if (!cityInfo) return;
      url = await getURL(cityInfo.latitude, cityInfo.longitude);
    } else {
      url = await getURL();
      cityInfo = await getCityFromCoords();
    }

    data = await getJSON(url);

    data.city = cityInfo.city;
    data.country = cityInfo.countryName;
    data.date = dateFormatted(data.current.time, "en-GB");

    appData = data;

    currentView._render(data);
    hourly._render(data);
    dailyView._render(data);
  } catch (err) {
    console.log("Error in currentController:", err);
  }
};

const init = function () {
  currentController();
  searchView.addHandlerSearch(currentController);
};

init();
