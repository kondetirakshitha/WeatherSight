let videoElement =document.createElement("video");
videoElement.id="bg-video";
videoElement.autoplay=true;
videoElement.loop=true;
videoElement.muted=true;
videoElement.playsInline=true;

Object.assign(videoElement.style,{
    position: "fixed",
    top: "50%",
    left: "50%",
    minWidth: "100%",
    minHeight: "100%",
    width: "auto",
    height: "auto",
    transform: "translate(-50%, -50%)",
    objectFit: "contain",
    zIndex: "-1",          
    opacity: "0",          
    transition: "opacity 1.5s ease"
});

document.addEventListener("DOMContentLoaded",()=>{
    document.body.appendChild(videoElement);
    document.querySelector(".details input").focus();
    updatetime();
    setInterval(updatetime,1000);
});

function updatetime(){
    let now=new Date();

    let hours=now.getHours();
    let minutes=now.getMinutes();

    hours=String(hours).padStart(2,'0');
    minutes=String(minutes).padStart(2,'0');

    const timeString=`${hours}:${minutes}`;
    document.getElementById("time").textContent=timeString;
}

document.querySelector('.details input[type="text"]').addEventListener("keydown",function(event){
    const key=event.key;
    if(key==="Enter"){
        event.preventDefault();

        document.querySelector(".btn").click();
    }
});

const apiKey="b256544ec93f6a118d0f30880892ab76";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?";

async function checkWeather(city){
    if(!city)
        return;
    try{
        document.getElementById("loading").style.display="block";
        const response = await fetch(apiUrl + `q=${city}&appid=${apiKey}&units=metric`);
        if(response.status===404){
            alert("City not found. Please try again.");
            return;
        }
        const data = await response.json();
        document.getElementById("loading").style.display="none";
        console.log(data);

        document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°`;
        document.getElementById("location").textContent = `${data.name}`;

        document.getElementById("weather").innerHTML=` <img src="images/weather.jpg" class="icons">Weather: ${data.weather[0].main}`;

        document.getElementById("tempMin").innerHTML=`<img src="images/temp min.jpg" class="icons" > Min Temp: ${Math.round(data.main.temp_min)}°C`;
        document.getElementById("tempMax").innerHTML=`<img src="images/temp max.jpg" class="icons"> Max Temp: ${Math.round(data.main.temp_max)}°C`;

        document.getElementById("humidity").innerHTML = `<img src="images/humi.jpg" class="icons"> Humidity: ${data.main.humidity}%`;
        document.getElementById("windSpeed").innerHTML = `<img src="images/wind.jpg" class="icons"> Wind Speed: ${(data.wind.speed*3.6).toFixed(1)} km/h`;

        const currentHour=new Date().getHours();
        const isDaytime = currentHour >= 5 && currentHour<=17;

        const weatherCondition = data.weather[0].main.toLowerCase();
        const details = document.querySelector(".details");
        const temp = document.getElementById("temp");
        const location = document.getElementById("location");
        const time = document.querySelectorAll(".time");

        let videofile = "";
        const body = document.body;

        if(isDaytime){
            if(weatherCondition.includes("clear")){
                videofile = "images/sunny day.mp4";
                
                details.style.color = "black";
                temp.style.color = "black";
                location.style.color = "black";
                time.forEach(t => t.style.color = "black");
            }
            else if(weatherCondition.includes("clouds")){
                videofile = "images/cloudy.mp4";
                details.style.color = "white";
                temp.style.color = "white";
                location.style.color = "white";
                time.forEach(t => t.style.color = "white");
            }

            else if(weatherCondition.includes("rain") || weatherCondition.includes("thunderstorm")){
                videofile = "images/rainy day.mp4";

                details.style.color = "#d6e6ff";
                temp.style.color = "#d6e6ff";
                location.style.color = "#d6e6ff";
                time.forEach(t => t.style.color = "#d6e6ff");
            }

            else if(
                weatherCondition.includes("mist") ||
                weatherCondition.includes("fog") ||
                weatherCondition.includes("drizzle")
            ){
                videofile = "images/snowy day.mp4";
        
                details.style.color = "#222";
                temp.style.color = "#222";
                location.style.color = "#222";
                time.forEach(t => t.style.color = "#222");
            }

        }

        else{

            if(weatherCondition.includes("clear")){
                videofile = "images/sunnny night.mp4";

                details.style.color = "white";
                temp.style.color = "white";
                location.style.color = "white";
                time.forEach(t => t.style.color = "white");
            }

            else if(weatherCondition.includes("clouds")){
                videofile = "images/cloudy night.mp4";

                details.style.color = "white";
                temp.style.color = "white";
                location.style.color = "white";
                time.forEach(t => t.style.color = "white");
            }

            else if(weatherCondition.includes("rain") || weatherCondition.includes("thunderstorm")){
                videofile = "images/rainy night.mp4";

                details.style.color = "#d6e6ff";
                temp.style.color = "#d6e6ff";
                location.style.color = "#d6e6ff";
                time.forEach(t => t.style.color = "#d6e6ff");
            }

            else if(
                weatherCondition.includes("mist") ||
                weatherCondition.includes("fog") ||
                weatherCondition.includes("drizzle")
            ){
                videofile = "images/snowy night.mp4";

                details.style.color = "white";
                temp.style.color = "white";
                location.style.color = "white";
                time.forEach(t => t.style.color = "white");
            }

        }
                if(videofile){
                    if(!videoElement.src.includes(videofile)){
                        videoElement.src=videofile;
                        videoElement.load();

                        videoElement.onloadeddata=()=>{
                        videoElement.style.opacity="1";
                        };
                    }
                }else{
                    videoElement.style.opacity="0";
                    videoElement.src="";
                }
                document.querySelector('.details input[type="text"]').value = "";
            }
            catch(error){
                document.getElementById("loading").style.display="none";
                alert("Unable to fetch weather data. Please check your internet connection.");
            }
}
document.querySelector(".btn").addEventListener("click",()=>{
    const searchBox=document.querySelector('.details input[type="text"]');
    checkWeather(searchBox.value);
})