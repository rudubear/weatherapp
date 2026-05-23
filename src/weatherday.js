//weather day

export class weatherDay {
  constructor(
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
  ) {
    this.datetime = new Date(datetime);
    this.location = location;
    this.conditions = conditions;
    this.description = description;
    this.tempFH = tempFH;
    this.tempFHmax = tempFHmax;
    this.tempFHmin = tempFHmin;
    this.icon = icon;
    this.precip = precip;
    this.preciptype = preciptype;
    this.windspeed = windspeed;
  }

  get date_month_and_day() {
    return this.datetime.toDateString();
  }

  get date_monthLong() {
    return this.datetime.toLocaleDateString("default", { month: "long" });
  }

  get date_monthShort() {
    return this.datetime.toLocaleDateString("default", { month: "long" });
  }

  get tempC() {
    return this.convertFarenheightToCelsius(this.tempFH);
  }
  get tempCMin() {
    return this.convertFarenheightToCelsius(this.tempFHmin);
  }

  get tempCMax() {
    return this.convertFarenheightToCelsius(this.tempFHmax);
  }

  convertFarenheightToCelsius(FTemp) {
    return Math.round((((FTemp - 32) * 5) / 9) * 10) / 10;
  }
}
