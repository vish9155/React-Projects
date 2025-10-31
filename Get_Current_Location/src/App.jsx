import { useEffect, useState } from "react";

export default function App() {

  let [location, setlocation] = useState(null)
  let [forecast, setforcast] = useState(null)

  async function getdata(lat, long) {

    let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=909e51cb6bc349d4bfa135006252807&q=${lat},${long}&days=1&aqi=yes&alerts=yes`)
    console.log(response);
    return await response.json()

  }

  function getlocation() {


    navigator.geolocation.getCurrentPosition(async (position) => {

      console.log(position.coords.latitude, position.coords.longitude)


      let info = await getdata(position.coords.latitude, position.coords.longitude)
      console.log(info)
      console.log(info.forecast.forecastday)
      setlocation(info.location)
      setforcast(info.forecast.forecastday)
    }, (err) => {
      console.log("Error")
    })
  }

  // useEffect(() => {
  //   getlocation()
  // }, [])

  return (
    <>
      <div className="main">

        <div className="location">
          <div className="btnfield">
            <button onClick={getlocation}>Get Current Location</button>
          </div>

          <div className="locationInfo">
            <span>{location ? location.name : null}</span><span>{location ? location.region : null}</span> <span>{location ? location.country : null}</span><span>{location ? location.localtime : null}</span>
          </div>
          <div className="forecast">
            {
              forecast ? forecast.map((item, index) => (
                <div className="content" key={index}>
                 <div className="cardaily">
                   <h2><span>Sunrires/Sunset:{item.astro.sunrise}/{item.astro.sunset}</span></h2>

                  <h4><img src={item.day.condition.icon} alt="" /><span>{item.day.condition.text}</span></h4>
                  <span>Temp_C: <span>{item.day.maxtemp_c}</span>/{item.day.mintemp_c}</span>
                  <h4><span>avghumidity:{item.day.avghumidity}%</span></h4>
                  <h5><span>rain:{item.day.daily_chance_of_rain}%</span></h5>
                 </div>
                  <div className="hourly">
                    {
                      item.hour.map((hitem, index) => (
                        <div className="hourcard" key={index}>
                         <div className="imgbox">
                           <img src={hitem.condition.icon} alt="" />

                         </div>
                          <div className="info">
                            <h2>{hitem.condition.text}</h2>
                            <h3>temp:{hitem.temp_c}</h3>
                            <h4>humidity:{hitem.humidity}%</h4>
                            <h4>rain{hitem.chance_of_rain}%</h4>
                            <span>{hitem.time}</span> 
                          </div>
                        </div>
                      ))
                    }
                  </div>
                </div>
              )) : null
            }
          </div>
        </div>

      </div>

    </>
  )
}