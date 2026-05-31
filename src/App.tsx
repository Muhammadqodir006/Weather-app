import React from 'react';
import {useState} from "react";
import Search from "./components/Search";
import WeatherCard from './components/WeatherCard';
import { fetchWeather } from './api/weatherApi';
import { WeatherData } from './types/weather';
import './App.css';



const App: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError("");
      try{
        const data = await fetchWeather(city);
        setWeather(data);
      } catch (e) {
        setError("City not found");
      }finally {
        setLoading(false);
      }
  }

  return (
    <div style={{
      padding: 20,
      maxWidth: 600,
      margin: "0 auto"
    }}>
      <h1 style={{
        textAlign: "center"
      }}>Weather App</h1>

      <Search onSearch={handleSearch}/>

      {loading && <p style={{
        marginTop: 20
      }}>Loading..</p>}
      {error && <p style={{
        marginTop: 20,
        color: "red"
      }}>{}error</p>}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
};

export default App;