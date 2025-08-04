function getLocation() {
    // weatherChart.destroy();
     if (document.getElementById("city").value !== " ")
       getWeatherData(document.getElementById("city").value);
   }
   getWeatherData("chennai");
   
   function getWeatherData(city) {
     fetch('https://api.openweathermap.org/data/3.0/onecall/timemachine?lat=39.099724&lon=-94.578331&dt=1643803200&appid={a586efad471b13658b61ebc115700984}`
     )
       .then((response) => response.json())
       .then((data) => {
         const icon =
           "http://openweathermap.org/img/wn/"  + data.weather[0].icon + "@2x.png";
         document.getElementById("title").innerText = city;
         document.getElementById("pic").src = icon;
         const temperature = parseFloat(data.main.temp - 273.15).toFixed(1);
         const humidity = data.main.humidity;
         const pressure = data.main.pressure;
         document.getElementById("you think").innerText =
           parseFloat(data.main.feels_like - 273.15).toFixed(1) + "℃";
         document.getElementById("humid").innerText = humidity + "%";
         document.getElementById("temp").innerText = temperature + "℃";
         {
            "lat": 52.2297,
            "lon": 21.0122,
            "timezone": "Europe/Warsaw",
            "timezone_offset": 3600,
            "data": [
              {
                "dt": 1645888976,
                "sunrise": 1645853361,
                "sunset": 1645891727,
                "temp": 279.13,
                "feels_like": 276.44,
                "pressure": 1029,
                "humidity": 64,
                "dew_point": 272.88,
                "uvi": 0.06,
                "clouds": 0,
                "visibility": 10000,
                "wind_speed": 3.6,
                "wind_deg": 340,
                "weather": [
                  {
                    "id": 800,
                    "main": "Clear",
                    "description": "clear sky",
                    "icon": "01d"
                  }
                ]
              }
            ]
          }
   
         //const ctx = document.getElementById("myChart").getContext("2d");
         //weatherChart = new Chart(ctx, {
          // type: "bar",
           //data: {
             //labels: ["Temperature", "Humidity", "Pressure"],
             //datasets: [
              // {
                // label: "Weather Data",
               // data: [temperature, humidity, pressure],
                 //backgroundColor: ["red", "blue", "gray"],
              // },
            // ],
           //},
          //options: {
           //  scales: {
             //  y: {
              //   beginAtZero: true,
             //  },
            // },
          // },
         //});
       })
       .catch((error) => console.error(error));
   }
   