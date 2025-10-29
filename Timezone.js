import moment from "moment-timezone";

export function getCountryTime(country) {
  try {
    const timezone = moment.tz.zonesForCountry(country.toUpperCase())[0];
    return moment().tz(timezone).format("YYYY-MM-DD HH:mm:ss");
  } catch {
    return moment().format("YYYY-MM-DD HH:mm:ss");
  }
}