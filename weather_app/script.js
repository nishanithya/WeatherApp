const apiKey="07d83bfd512db4f404622df47e12331a";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const search_city=document.querySelector(".search input");
const search_btn=document.querySelector(".search button");
const image=document.querySelector(".weather-icon");
async function fetchWeather(city){
    const response=await fetch(apiUrl+city+`&appid=${apiKey}`);
    if(response.status==404){
        alert("City Not Found!!!");
        return;
    }
    
    let data=await response.json();
    console.log(data);
    
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp) +"°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity +" %";
    document.querySelector(".wind").innerHTML=data.wind.speed +" km/h"

    
    
    if(data.weather[0].main=="Clouds"){
        image.src="images/clouds.png";
    }
    else if(data.weather[0].main=="Rain"){
        image.src="images/rain.png";
    }
    else if(data.weather[0].main=="Clear"){
        image.src="images/sun.png";
    }
    else if(data.weather[0].main=="Mist"){
        image.src="images/haze.png";
    }
    else if(data.weather[0].main=="Drizzle"){
        image.src="images/rain.png";
    }
    document.querySelector(".weather").style.display="block";
}

search_btn.addEventListener("click",()=>{
fetchWeather(search_city.value);
});


