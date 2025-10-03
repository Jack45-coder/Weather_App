import React, { useState, useEffect } from "react";

function FetchWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("");
  const [query, setQuery] = useState("Delhi");

  const API_KEY = "5da2fc9bcc9b68ce35449a9830e322cf";

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric`
        );
        if (!res.ok) {
          throw new Error("Weather data not found");
        }
        const data = await res.json();
        setWeather(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [query]);

  const handleSearch = () => {
    if(city.trim() !== ""){
        setQuery(city);
    }
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <>
      <div className="p-6 max-w-md mx-auto text-center">
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter your city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="border p-2 rounded w-full"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Search
          </button>
        </div>
      </div>

      <div className="p-4 bg-blue-100 rounded-xl shadow-md text-center text-gray-700">
        <h1 className="text-2xl font-bold mb-2">
          Weather in {weather.name}, {weather.sys.country}
        </h1>
        <p className="text-lg font-semibold">🌡️ Temp: {weather.main.temp} °C</p>
        <p className="text-lg font-semibold">
          ☁️ Condition: {weather.weather[0].description}{" "}
        </p>
        <p className="text-lg font-semibold">
          💨 Wind: {weather.wind.speed} m/s
        </p>
      </div>
    </>
  );
}

export default FetchWeather;
