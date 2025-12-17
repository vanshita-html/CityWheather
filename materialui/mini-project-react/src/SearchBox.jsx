import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({updateInfo}) {
        let[city, setCity] = useState("");
        let[error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY ="18583b9d991c6b2770d50e8e863f68cd";

    let getWeatherInfo = async () => {
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let data = await response.json();
        let result = {
            temperature: data.main.temp,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            weatherType: data.weather[0].main,
            city: data.name,
            windSpeed: data.wind.speed,
            country: data.sys.country,
            sunsetTime: data.sys.sunset,
        };
        console.log(result);
        return result;
        }
        catch(err){
            throw err;
        }
    };




    let handleChange = (event) => {
        setCity(event.target.value);
    };

    let handleSubmit = async (event) => {
        try {
            event.preventDefault();
        console.log("Searching weather for:", city);
        setCity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        }
        catch(err){
            setError(true);
            console.log("Error fetching weather data:", err);
        }
    };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
        id="city"
        label="City Name"
        variant="outlined"
        value={city}
        onChange={handleChange}
        required/>
        <br /><br />
        <Button variant="contained" type='submit'>Search</Button>
        {error && <p style={{color:"red"}}>Error fetching data. Please try again.</p>}
      </form>
    </div>
  );
}