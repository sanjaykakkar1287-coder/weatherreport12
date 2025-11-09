import React from "react";
import { useWeather } from "./context"; 
import "./App.css";

const Uidesign = () => {
  const weather = useWeather();

  return (
    <div className="card">
      <input
        type="text"
        placeholder="Search City"
        value={weather.searchCity}
        onChange={(e) => weather.setSearchCity(e.target.value)}
      />
      <button onClick={weather.fetchData}>Search</button>

      {weather.loading && <p>Loading weather data...</p>}
      {weather.error && <p style={{ color: "red" }}>{weather.error}</p>}

      {weather.data && (
        <>
          <h2>Temperature: {weather.data?.current?.temp_c}°C</h2>
          <img src={weather.data?.current?.condition?.icon} alt="Weather" />
          <h3>{weather.data?.location?.name}</h3>
          <h4>Country: {weather.data?.location?.country}</h4>
          <p>{weather.data?.current?.condition?.text}</p>
        </>
      )}
    </div>
  );
};

export default Uidesign;
