const API_KEY = "347a0de3a610460c97e155904250911";
const BASE_URL = "https://api.weatherapi.com/v1/current.json";

export const getCityData = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}?key=${API_KEY}&q=${query}&aqi=yes`);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    return null;
  }
};
