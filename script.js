const button = document.getElementById("button");
const cityInput = document.getElementById("cityInput");

async function getWeather(city) {
  const apiKey = "eef1ae1e8cbe7b32b68bd2575bf4838a";
  const urlCurrent = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ru`;
  const urlForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=ru`;

  try {

    const resCurrent = await fetch(urlCurrent);
    if (!resCurrent.ok) throw new Error("Город не найден");
    const dataCurrent = await resCurrent.json();


    const resForecast = await fetch(urlForecast);
    const dataForecast = await resForecast.json();


    const today = new Date().toISOString().split("T")[0];
    const todayTemps = dataForecast.list.filter(item =>
      item.dt_txt.startsWith(today)
    ).map(item => item.main.temp);

    const minTemp = Math.min(...todayTemps);
    const maxTemp = Math.max(...todayTemps);


    alert(`
      Город: ${dataCurrent.name}
      Сейчас: ${dataCurrent.main.temp}°C
      Мин: ${minTemp.toFixed(1)}°C
      Макс: ${maxTemp.toFixed(1)}°C
    `);

  } catch (err) {
    alert("Ошибка: " + err.message);
  }
}

button.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  } else {
    alert("Введи город чувырла");
  }
});
