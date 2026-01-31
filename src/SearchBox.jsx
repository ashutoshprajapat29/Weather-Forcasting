import Button from '@mui/material/Button';
import "./SearchBox.css"
import TextField from '@mui/material/TextField';
import { useState } from 'react';
export default function SearchBox({updateInfo}){
    let[city,setcity]=useState("");
    let [error,seterror]=useState(false);
    
    let apiUrl="https://api.openweathermap.org/data/2.5/weather"
    let API_KEY=import.meta.env.VITE_WEATHER_API_KEY;

    let getWeatherInfo=async()=>{
        try{
      let response= await fetch(`${apiUrl}?q=${city}&appid=${API_KEY}`) ;
        let jsonResponse= await response.json();
        console.log(jsonResponse);
         let results={
            city:city,
            temp:jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelsLike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description,
        }
        console.log(results);
        return results;
    }catch(err){
        throw (err);
    } 
    };
    let handleChange=(event)=>{
        setcity(event.target.value);
    };
    let handleSubmit=async(event)=>{
        try{
        event.preventDefault();
        console.log(city);
        setcity("")
        let newinfo=await getWeatherInfo();
        updateInfo(newinfo)
        }catch(err){
            seterror(true)
        }
    }
    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange} />
                <br></br>
                <Button variant='contained' type='submit'>Search</Button>
                {error&& <p style={{color:"red"}}>NO SUCH PLACE EXISTS</p>}
            </form>
        </div>
    )
}