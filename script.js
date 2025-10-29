async function getWeather() {
      const location = document.getElementById('locationInput').value.trim();
      const resultDiv = document.getElementById('result');

      if (!location) {
        resultDiv.innerHTML = '<p class="error">Please enter a location.</p>';
        return;
      }

      const apiKey = "6b6193b75dcd44d1ae835121252810";
      const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

      try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
          resultDiv.innerHTML = `<p class="error">${data.error.message}</p>`;
          return;
        }

        resultDiv.innerHTML = `
          <div class="location">${data.location.name}, ${data.location.country}</div>
          <div class="temp">${data.current.temp_c}°C</div>
          <div class="condition">${data.current.condition.text}</div>
          <img src="${data.current.condition.icon}" alt="weather icon" />
        `;
    } catch (error) {
      resultDiv.innerHTML = `<p class="error">Unable to fetch data. Try again later.</p>`;
    }
  }