// index.js
import "./styles.css";

import { IMAGES, TEXTS, api_key, base_api_url } from "./constants.js";
import { logMessage } from "./logger.js";

import img_background from "../assets/images/image_background.jpg";

import * as DOMRenderer from "./renderHTML.js";
import { weatherDay } from "./weatherday.js";

console.log(DOMRenderer);

let divContent = document.getElementById("content");
let divBody = document.querySelector("body");

divBody.style.backgroundImage = `url(${img_background})`;

let weatherForecast = [];

let currentTempType = "C";

//divBody.innerText = TEXTS.txt_Welcome;

const mySearchBtn = document.getElementById("btn_Search");
mySearchBtn.addEventListener("click", Search);

function Search() {
  let searchString = document.getElementById("searchText").value;
  let compString = `${base_api_url}${searchString}/?key=${api_key}`;
  loadScreenToggle(divContent);

  fetch(compString)
    .then(function (response) {
      logMessage("stage 1");
      //logMessage(response);
      if (response.ok !== true) {
        throw new Error(`${response.status} status code recieved`);
      } else {
        logMessage("initial response was ok!");
      }

      return response.json();
    })
    .then(function (response2) {
      logMessage("stage 2");
      logMessage(response2);
      loadScreenToggle(divContent);
      collectWeatherForecast(response2);
    })
    .catch(function (err) {
      logMessage("stage error");
      logMessage(err);
      loadScreenToggle(divContent);
    });

  console.log(`search string was ${compString}`);
  currentTempType = getTempType();
}

function collectWeatherForecast(myForecastJSON) {
  logMessage("Collecting weather forecast for 15 days");
  weatherForecast = [];
  let resolvedLocation = myForecastJSON.resolvedAddress;

  myForecastJSON.days.forEach((day) => {
    const datetime = day.datetime;
    const location = resolvedLocation;
    const conditions = day.conditions;
    const description = day.description;
    const tempFH = day.temp;
    const tempFHmax = day.tempmax;
    const tempFHmin = day.tempmin;
    const icon = day.icon;
    const precip = day.precip;
    const preciptype = day.preciptype;
    const windspeed = day.windspeed;
    weatherForecast.push(
      new weatherDay(
        datetime,
        location,
        conditions,
        description,
        tempFH,
        tempFHmax,
        tempFHmin,
        icon,
        precip,
        preciptype,
        windspeed
      )
    );
  });
  console.log(weatherForecast);

  const myP1 = DOMRenderer.createHTMLelement_P(
    weatherForecast[0].date_month_and_day
  );

  const myP2 = DOMRenderer.createHTMLelement_P(
    weatherForecast[0].date_monthShort
  );

  const myP3 = DOMRenderer.createHTMLelement_P(
    weatherForecast[0].date_monthLong
  );

  divContent.replaceChildren(...currentDayForecastShort());
}

function loadScreenToggle(targetDiv) {
  const currentLoadScreenP = document.getElementById("pLoadScreen");
  if (currentLoadScreenP === null) {
    const myP_LoadScreen = DOMRenderer.createHTMLelement_P("Loading...");
    myP_LoadScreen.setAttribute("id", "pLoadScreen");
    targetDiv.replaceChildren();
    targetDiv.appendChild(myP_LoadScreen);
    console.log("trigger loading screen");
  } else {
    currentLoadScreenP.parentNode.removeChild(currentLoadScreenP);
    console.log("remove loading screen");
  }
}

function currentDayForecastShort() {
  let currentDayForecast = weatherForecast[0];

  let p_Location = DOMRenderer.createHTMLelement_P(currentDayForecast.location);
  let p_Conditions = DOMRenderer.createHTMLelement_P(
    currentDayForecast.conditions
  );
  let p_temp = undefined;
  let p_tempMax = undefined;
  let p_tempMin = undefined;
  if (currentTempType === "C") {
    p_temp = DOMRenderer.createHTMLelement_P(
      `Current temperature ${currentDayForecast.tempC} Celsius`
    );
    p_tempMax = DOMRenderer.createHTMLelement_P(
      `Current temperature ${currentDayForecast.tempCMax} Celsius`
    );
    p_tempMin = DOMRenderer.createHTMLelement_P(
      `Current temperature ${currentDayForecast.tempCMin} Celsius`
    );
  } else if (currentTempType === "F") {
    p_temp = DOMRenderer.createHTMLelement_P(
      `Current temperature ${currentDayForecast.tempFH} Farenheight`
    );
    p_tempMax = DOMRenderer.createHTMLelement_P(
      `Current temperature ${currentDayForecast.tempFHmax} Farenheight`
    );
    p_tempMin = DOMRenderer.createHTMLelement_P(
      `Current temperature ${currentDayForecast.tempFHmin} Farenheight`
    );
  }

  return [p_Location, p_Conditions, p_temp, p_tempMax, p_tempMin];
}

function currentDayForecastDetailed() {
  //TODO
}

function fiveDayForecastShort() {
  //TODO
}

function getTempType() {
  if (document.getElementById("tempTypeC").checked === true) {
    return "C";
  }

  if (document.getElementById("tempTypeF").checked === true) {
    return "F";
  }

  throw new Error("how'd we get here? no temp selected");
}

//https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Whitby/2026-04-10/2026-04-13/?key=ZHTQDTKV5K98EZL6FFCPEHAM7
