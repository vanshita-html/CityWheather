import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";


export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        temperature: "27.01",
        humidity: "26",
        pressure: "1013",
        weatherType: "Haze",
        city: "Nagpur",
        windSpeed: "1.54",
        country: "India",
        sunsetTime: "1765627420",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };



    return (
        <div style={{textAlign:"center" }}>
            <h2>Weather App Component</h2>

            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}