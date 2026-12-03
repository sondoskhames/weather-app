const GEO_URL = import.meta.env.VITE_GEO_URL;
const WEATHER_URL = import.meta.env.VITE_WEATHER_URL;


async function getCoords(cityName) {
  const res = await fetch(`${GEO_URL}/search?name=${cityName}&count=1`);
  const data = await res.json();


  if (!data.results) {
    throw new Error("City not found");
  }

  const city = data.results[0];
  return {
    name: city.name,
    country: city.country,
    latitude: city.latitude,
    longitude: city.longitude,
  };
}


async function getCurrent(latitude, longitude) {
  const res = await fetch(
    `${WEATHER_URL}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
  );
  const data = await res.json();
  return data.current;
}


export async function getWeatherByCityName(cityName) {
  const place = await getCoords(cityName);
  const current = await getCurrent(place.latitude, place.longitude);
  return { place, current };
}


export async function getWeatherByPlace(place) {
  const current = await getCurrent(place.latitude, place.longitude);
  return { place, current };
}