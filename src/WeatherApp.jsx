import { useState } from "react";
import InfoBox from "./infoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp(){
    let [weatherInfo,setweatherInfo]=useState({
        city:"Delhi",
        feelsLike:34,
        humidity:50,
        temp:434,
        tempMin:44,
        tempMax:43,
        weather:"cloudy",
    })
    let updateInfo=async(result)=>{
        setweatherInfo(result)
    }
    return(
        <div style={{textAlign:"center"}}>
            <h3>Weather App by Ashutosh</h3>
            <SearchBox updateInfo={updateInfo}></SearchBox>
            <InfoBox info={weatherInfo}></InfoBox>
        </div>
    )
}