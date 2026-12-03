export default function Weather({weather}) {
  return (
      <>
          <div>The weather in <span>{weather.name}</span></div>
          <img src={`https://openweathermap.org/img/w/${weather.weather[0].icon}.png`} alt="weather icon" id="icon" />
          <div><span>{weather.main.temp}</span> and <span>{weather.weather[0].description}</span></div>
      </>
  )
}
