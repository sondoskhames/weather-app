import { describeWeather } from "../utils/weatherCodes.js";
import { useFavorites, placeId } from "../store/favoritesStore.js";

export default function WeatherCard({ place, current }) {
  const { favorites, add, remove } = useFavorites();

  const isFav = favorites.some((f) => placeId(f) === placeId(place));

  const { emoji, label } = describeWeather(current.weather_code);

  
  function toggleFavorite() {
    if (isFav) {
      remove(place);
    } else {
      add(place);
    }
  }

  return (
    <div className="bg-white p-5 rounded-lg shadow dark:bg-slate-900">
      <h2 className="text-2xl font-bold">
        {place.name}, {place.country}
      </h2>

      <p className="text-5xl my-4">
        {emoji} {Math.round(current.temperature_2m)}°C
      </p>

      <p>{label}</p>
      <p>💧 Humidity: {current.relative_humidity_2m}%</p>
      <p>💨 Wind: {current.wind_speed_10m} km/h</p>

      <button onClick={toggleFavorite} className="mt-4 border px-3 py-1 rounded">
        {isFav ? "⭐ Saved" : "☆ Save"}
      </button>
    </div>
  );
}