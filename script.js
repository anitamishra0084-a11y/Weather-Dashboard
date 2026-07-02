async function getWeather(){

const city=document.getElementById("city").value;

const weatherCard=document.getElementById("weatherCard");

const error=document.getElementById("error");

error.innerHTML="";

weatherCard.style.display="none";

if(city===""){

error.innerHTML="Please enter a city name.";

return;

}

try{

const response=await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

);

if(!response.ok){

throw new Error("City not found");

}

const data=await response.json();

document.getElementById("cityName").innerHTML=

`${data.name}, ${data.sys.country}`;

document.getElementById("temp").innerHTML=

`${data.main.temp} °C`;

document.getElementById("desc").innerHTML=

data.weather[0].description;

document.getElementById("humidity").innerHTML=

`${data.main.humidity}%`;

document.getElementById("wind").innerHTML=

`${data.wind.speed} m/s`;

document.getElementById("pressure").innerHTML=

`${data.main.pressure} hPa`;

document.getElementById("icon").src=

`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

weatherCard.style.display="block";

}catch(err){

error.innerHTML=err.message;

}

}