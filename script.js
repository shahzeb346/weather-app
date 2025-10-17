

const apiKey = "61e42266c533c6c84cc1300c598c946d"
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".image-icon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if(response.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }else{
        const data = await response.json();
    console.log(data)

    document.querySelector(".weather h2").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".col h2").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    const weatherType = data.weather[0].main.toLowerCase();
    if( weatherType=== "clouds"){
        weatherIcon.src = "images/clouds.png"
    }else if(weatherType === "clear"){
        weatherIcon.src = "images/clear.png"
    }else if(weatherType === "drizzle"){
        weatherIcon.src = "images/drizzle.png"
    }else if(weatherType === "humidity"){
        weatherIcon.src = "images/humidity.png"
    }else if(weatherType=== "mist"){
        weatherIcon.src = "images/mist.png"
    }else if(weatherType === "rain"){
        weatherIcon.src = "images/rain.png";
    }
document.querySelector(".weather").style.display = "block";
 document.querySelector(".error").style.display = "none";

}
    }
    



searchBtn.addEventListener("click", ()=>{
checkWeather(searchBox.value);
})

