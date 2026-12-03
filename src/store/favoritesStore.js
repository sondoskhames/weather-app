import { create } from "zustand";
import { persist } from "zustand/middleware";
export const placeId = (place) => `${place.latitude},${place.longitude}`;

export const useFavorites = create(
  persist(
    (set) => ({
      favorites: [],

     
      add: (place) =>
        set((state) => {
          const exists = state.favorites.some(
            (f) => placeId(f) === placeId(place)
          );
          if (exists) {
            return state;
          }
          return { favorites: [...state.favorites, place] };
        }),

      
      remove: (place) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (f) => placeId(f) !== placeId(place)
          ),
        })),
    }),
    { name: "weather-favorites" } 
  )
);