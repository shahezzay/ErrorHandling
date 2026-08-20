function getRecipe() {
  try {
    console.log("33");
    let num1 = 2;
    let num2 = 3;
    const total = num1 + num2;
    alert(total);
  } catch (err) {
    console.log(err);
    alert("something went wring");
  }
}

async function getWeather() {
  try {
    const weatherRes = await fetch(
      "https://p2pclouds.up.railway.app/v1/learn/weather?city=lahore",
    );

    const weatherData = await weatherRes.json();
    console.log(weatherData);
  } catch (err) {
    alert("Something went wrong");
  }
}
