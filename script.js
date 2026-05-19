async function getWeather() {

  const input = document.getElementById("userInput");
  const city = input.value;

  if(city === "") return;

  const chatBox = document.getElementById("chatBox");

  // User Message
  const userMsg = document.createElement("div");
  userMsg.classList.add("message", "user");
  userMsg.innerText = city;
  chatBox.appendChild(userMsg);

  // OpenWeather API Key
  const apiKey = "43e93fc30d0a2f59265df83732cee2fd";

  // API URL
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`;

  try {

    const response = await fetch(url);
    const data = await response.json();

    const botMsg = document.createElement("div");
    botMsg.classList.add("message", "bot");

    if(data.cod == 200){

      botMsg.innerText =
      `🌤 Weather in ${data.name}
Temperature: ${data.main.temp}°C
Condition: ${data.weather[0].description}
Humidity: ${data.main.humidity}%`;

    } else {

      botMsg.innerText = "City not found!";
    }

    chatBox.appendChild(botMsg);

  } catch(error){

    const errorMsg = document.createElement("div");
    errorMsg.classList.add("message", "bot");
    errorMsg.innerText = "Error fetching weather data!";
    chatBox.appendChild(errorMsg);
  }

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}