
import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "5548b7959234c62d49bcd78f4aa41cc4";

  const fetchWeather = () => {
    fetch(
      `https://api.weatherstack.com/current?access_key=${API_KEY}&query=${city}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        if (data.error) {
          alert(data.error.info);
          return;
        }

        setWeather(data);
      })
      .catch((error) => {
        console.log(error);
        alert("Something went wrong");
      });
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", backgroundColor: "lightblue", }}>
      <h2>Simple Weather App</h2>

      <div style={{ display: "flex", gap: "10px", alignItems: "center", }}> 
        <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Enter city" style={{ padding: "10px", width: "250px", }}/> 
        <button onClick={fetchWeather} style={{ padding: "10px 15px", cursor: "pointer", }} > Get Weather </button> 
          </div>

      {weather && (
        <div style={{ marginTop: "25px", padding: "25px", backgroundColor: "white", borderRadius: "10px", width: "350px", textAlign: "center", }}>
          <div>
            <h2>
            {weather.location.name}, {weather.location.region}, {weather.location.country}
          </h2>

          <h3>{weather.current.temperature}°C</h3>

          <p>
            Weather: {weather.current.weather_descriptions[0]}
          </p>
          </div>
         <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#ebf8fa", borderRadius: "8px", textAlign: "center", }}>
          <p>
            Feels Like: {weather.current.feelslike}°C
          </p>

          <p>
            Humidity: {weather.current.humidity}%
          </p>

          <p>
            Wind Speed: {weather.current.wind_speed} km/h
          </p>

          <p>
            Wind Direction: {weather.current.wind_dir}
          </p>

          <p>
            Pressure: {weather.current.pressure} mb
          </p>

          <p>
            Visibility: {weather.current.visibility} km
          </p>

          <p>
            Cloud Cover: {weather.current.cloudcover}%
          </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

