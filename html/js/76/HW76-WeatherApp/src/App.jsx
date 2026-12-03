import './App.css';
import { useState, useEffect } from 'react';
import Weather from './Weather';

export default App

function App() {
  const zip = '11219';
  const key = 'TestKey';
  
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getWeather = async () => {
      try {
        setError(null);
        const r = await fetch(`https://api.openweathermap.org/data/2.5/weather?zip=${zip}&appid=${key}&units=imperial&lang=he`);
        const weatherData = await r.json();

        if (!r.ok) {
          throw new Error(`${r.status} - ${r.statusText} - ${weatherData.message}`);
        }

        setWeather(weatherData);
      } catch (e) {
        console.error('oops', e);
        setError(e);
      }
    }

    getWeather();
  },[zip])

  return (
    <>
      <h1>{zip}</h1>

      {error ?
        <div>
          <div>No weather yet - error</div>
          <div>{error.message}</div>
        </div> : null
      }
      
      {weather ?
        <div>
          < Weather weather={weather}/>
        </div> : <div></div>
      }
    </>
  )
}



