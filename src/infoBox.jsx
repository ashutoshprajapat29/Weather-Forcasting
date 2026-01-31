import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./infoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({info}){
   let image_url="https://images.unsplash.com/photo-1532178910-7815d6919875?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2xvdWR5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
   let rain_img="https://images.unsplash.com/photo-1705077031869-51b60754302a?q=80&w=1109&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
   let winter_img="https://images.unsplash.com/photo-1646070301167-d497ab1f362e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fENvbGQlMjB3ZWF0aGVyJTIwaW1hZ2VzfGVufDB8fDB8fHww"
let summer_img="https://images.unsplash.com/photo-1687646569696-2ca1afc22a11?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
   return(
        <div className='infoBox'>
       
        <div className='cardContainer'>
          <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80 ? rain_img : info.temp-273 >20 ? summer_img :winter_img}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {(info.city).toUpperCase()}{info.humidity>80 ? <ThunderstormIcon></ThunderstormIcon> : info.temp-273 >20 ? <SunnyIcon></SunnyIcon> :<AcUnitIcon></AcUnitIcon>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
         <p>Temprature={Math.floor(info.temp-273)}&deg;C</p>
         <p>Humidity={info.humidity}</p>
         <p>Min Temp={Math.floor(info.tempMin-273)}&deg;C</p>
         <p>Max Temprature={Math.floor(info.tempMax-273)}&deg;C</p>
         <p>The weather is {info.weather} and feels Like {Math.floor(info.feelsLike-273)} &deg;C</p>
        </Typography>
      </CardContent>

    </Card>
  </div>
        </div>
    )
}