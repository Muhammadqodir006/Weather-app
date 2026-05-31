import React from "react";
import { WeatherData } from "../types/weather";

interface Props {
    data: WeatherData;
}

const WeatherCard: React.FC<Props> = ({data}) => {
    return (
        <div 
        style={{
            marginTop: 20,
            padding: 20,
            borderRadius: 8,
            background: "#f1f5f9",
            width: 300,
            textAlign: "center",
        }}>
            <h2>{data.name}</h2>

            <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt="weather icon"/>

            <h3 style={{
                fontSize: 32
            }}>{Math.round(data.main.temp)}C</h3>
            <p>{data.weather[0].desc}</p>

            <div style={{
                marginTop: 10
            }}>
                <p>Humidity: {data.main.humidity}%</p>
                <p>Wind: {data.wind.speed} m/s</p>
            </div>
        </div>
    );
};

export default WeatherCard;