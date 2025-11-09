import React, { createContext, useContext, useState, useEffect } from "react";
import { getCityData } from "./api.js";

const WeatherContext = createContext(null);
export const useWeather = () => useContext(WeatherContext);

export const WeatherProvider = (props) => {
  const [data, setData] = useState(null);
  const [searchCity, setSearchCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Function to fetch data by city name (for search button)
  const fetchData = async () => {
    if (!searchCity) {
      alert("Please enter a city name");
      return;
    }
    try {
      setLoading(true);
      setError("");
      const response = await getCityData(searchCity);
      setData(response);
    } catch (err) {
      console.error("Error fetching weather:", err);
      setError("Unable to fetch weather data.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Function to fetch weather by current location
  const fetchByLocation = async (lat, lon) => {
    try {
      setLoading(true);
      const response = await getCityData(`${lat},${lon}`);
      setData(response);
    } catch (err) {
      console.error("Error fetching location weather:", err);
      setError("Unable to fetch location weather.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ useEffect: Get user location automatically on load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          fetchByLocation(lat, lon); // Call API automatically
        },
        (error) => {
          console.error("Location access denied:", error);
          setError("Please enable location access to see your weather.");
        }
      );
    } else {
      setError("Geolocation is not supported by this browser.");
    }
  }, []); // Runs once when app loads

  return (
    <WeatherContext.Provider
      value={{ searchCity, setSearchCity, data, fetchData, loading, error }}
    >
      {props.children}
    </WeatherContext.Provider>
  );
};
