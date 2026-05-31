export interface WeatherData {
    name: string;
    main: {
        temp: number;
        humidity: number;
    };
    weather: {
        main: string;
        desc: string;
        icon: string;
    }[];
    wind: {
        speed: number;
    };
}