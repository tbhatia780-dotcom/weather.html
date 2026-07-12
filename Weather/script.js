const apiURL="weather.json";


const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});


async function getWeather() {

    let city = cityInput.value.trim();

    console.log("Searching:", city);


    if (city === "") {
        document.getElementById("error").innerHTML =
            "Please enter a city name";
        return;
    }


    try {

        let response = await fetch(apiURL);

        let data = await response.json();

        console.log(data);


        let result = data.find(function(item) {

            return item.city.toLowerCase() === city.toLowerCase();

        });


        if (result) {

            document.getElementById("weather").innerHTML = `

                <h2>📍 ${result.city}, ${result.country}</h2>

                <h1>${result.temperature}</h1>

                <h3>${result.condition}</h3>

                <hr>

                <p>💧 Humidity: ${result.humidity}</p>

                <p>🌬 Wind: ${result.wind}</p>

                <p>👀 Visibility: ${result.visibility}</p>

                <p>🕒 Local Time: ${result.time}</p>

                <p>📅 Date: ${result.date}</p>

            `;


            document.getElementById("error").innerHTML = "";

        }

        else {

            document.getElementById("weather").innerHTML = "";

            document.getElementById("error").innerHTML =
                "❌ City not found";

        }


    }

    catch(error) {

        console.log(error);

        document.getElementById("error").innerHTML =
            "⚠️ Cannot load weather.json";

    }

}