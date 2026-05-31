import axios from "axios";
import { WeatherData } from "../types/weather";

const API_KEY = "101543a84e8e760c7a967bdf518d4ae1";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const fetchWeather = async (city: string): Promise<WeatherData> => {
    const res = await axios.get(BASE_URL, {
        params: {
            q: city,
            units: "metric",
            appid: API_KEY,
        },
    });
    return res.data;
}