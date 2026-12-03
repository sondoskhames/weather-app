import { useFavorites, placeId } from "../store/favoritesStore.js";

export default function Favorites({ onSelect }) {
  const { favorites, remove } = useFavorites();

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-3">Favorite cities</h2>

      
      {favorites.length === 0 && <p>No favorite cities</p>}

      
      {favorites.map((place) => (
        <div
          key={placeId(place)}
          className="flex justify-between items-center border-b py-2"
        >
          <button onClick={() => onSelect(place)}>
            {place.name}, {place.country}
          </button>
          <button onClick={() => remove(place)} className="text-red-600">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}