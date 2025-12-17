import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';

export default function InfoBox({info}) {
    const INIT_URL = "https://images.unsplash.com/photo-1599059021750-82716ae2b661?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    let HOT_URL="https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    let COLD_URL="https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    let RAINY_URL="https://images.unsplash.com/photo-1536329978773-2f8ac431f330?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return (
    <div className="InfoBox">
        <div className='cardContainer'>
         <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
            info.humidity >80 ? RAINY_URL :
            info.temperature <20 ? COLD_URL :
            HOT_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} , {info.country}
        </Typography>
        <Typography variant="body2"  sx={{ color: 'text.secondary' }} component={"span"}>
            <div>Weather info: {info.weatherType}</div>
            <div>Temperature: {info.temperature} °C<br/></div>
            <div>Humidity: {info.humidity} %<br/></div>
            <div>Pressure: {info.pressure} hPa<br/></div>
            <div>Wind Speed: {info.windSpeed} m/s<br/></div>
            <div>Sunset Time: {info.sunsetTime} <br/></div>
        </Typography>
      </CardContent>
    </Card>
    </div>
    </div>
    );
}