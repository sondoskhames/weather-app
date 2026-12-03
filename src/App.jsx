import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import Favorites from "./components/Favorites.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { getWeatherByCityName, getWeatherByPlace } from "./api/weather.js";

export default function App() {
  const [query, setQuery] = useState(""); 
  const [result, setResult] = useState(null); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 
  async function searchCity(name) {
    setLoading(true);
    setError("");
    try {
      const data = await getWeatherByCityName(name.trim());
      setResult(data);
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
    setLoading(false);
  }

 
  async function showFavorite(place) {
    setLoading(true);
    setError("");
    try {
      const data = await getWeatherByPlace(place);
      setResult(data);
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    searchCity("Cairo");
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Weather App</h1>
        <ThemeToggle />
      </div>

      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={() => searchCity(query)}
        disabled={loading}
      />

      <div className="mt-6">
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-600">Error: {error}</p>}
        {result && !loading && (
          <WeatherCard place={result.place} current={result.current} />
        )}
      </div>

      <Favorites onSelect={showFavorite} />
    </div>
  );
}