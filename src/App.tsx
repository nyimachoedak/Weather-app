



import axios from "axios";
import { LocateIcon } from "lucide-react";
import { useEffect, useState } from "react";

interface Location{
  name:string;
  latitude:number;
  longitude:number;
}
interface Weather{
  temperature:number;
  windspeed:number;
  weathercode:number;
}
interface GeocodingResponse{
  result?: Location[];
}
interface WeatherResponse{
  current_weather: Weather;
}

function App() {
  const [search, setSearch] = useState("Dolpa");
  const [district, setDistrict] = useState("Dolpa");

  const [weather, setWeather] = useState<Weather|null>(null);
  const [location, setLocation] = useState<Location|null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const fetchWeather = async (districtName: string) => {
    try {
      setLoading(true);
      setError("");

      const locationResponse = await axios.get<GeocodingResponse>(
        "https://geocoding-api.open-meteo.com/v1/search",
        {
          params: {
            name: districtName,
            count: 1,
            language: "en",
            format: "json",
          },
        },
      );
      const result = locationResponse.data.result?.[0];

      if (!result) {
        setError("City Not Found");
        setWeather(null);
        return;
      }
      setLocation(result);
      //2.fetch weather
      const WeatherResponse= await axios.get<WeatherResponse>(
        "https://api.com.open-metro.com/v1/forecast",{
          params:{
            latitude: location?.latitude,
            longitude: location?.longitude,
            current_weather: true,
          },

        },
      );
      setWeather(WeatherResponse.data.current_weather);
      setDistrict(result.name);
    
    } catch (error) {
      console.log(error);
    }finally{
      setLoading(false)
    }
  };
  useEffect(()=> {
    fetchWeather("Dolpa");
  });
  const handleSearch=(e: React.FormEvent)=>{
    e.preventDefault();
    if(!search.trim())return;
    fetchWeather(search);
  }
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max rounded-xl bg-white">
        <h1>Weather App</h1>
        <form onSubmit={handleSearch}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search District"
            className="flex-1 rounded border px-3 py-2"
          />
          <button type="submit" className="rounded bg-black p-3 py-2">Search

          </button>
        </form>
        {loading &&(
          <div>
           <p className="mt-6 text-gray-600">Loading...</p>
            </div>
        )}
       {error && <p className="text-red-500 mt-6">{error}</p>}
        {!loading && weather && location && (
          <div>
            <h2 >{district}</h2>
            <div>
              <p>
                Temperature:{" "}<strong>{weather.temperature}°C</strong>
              </p>
              <p>
                Wind Speed:{" "}<strong>{weather.windspeed}Km/hrs</strong>
              </p>
              <p>
                Weather Code:{" "}<strong>{weather.weathercode}</strong>
              </p>
            </div>
          </div>)}
      </div>
    </div>
  );
}

export default App;



