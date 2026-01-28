const dogButton = document.getElementById("dog-button");
const catButton = document.getElementById("cat-button");
const jokeButton = document.getElementById("joke-button");

const weatherApiKey = "847d155363d596b0682087eadccb4603";
const weatherButton = document.getElementById("weather-button");
const weatherDisplay = document.getElementById("weather-output");

const currencyApiKey = "fca_live_GR3cEDXv9DYtidJEoG1luYDH3ZdybjeAL8EIdspE";
const currencyButton = document.getElementById("currency-button");
const currencyDisplay = document.getElementById("currency-output");
const currencyFromInput = document.getElementById("currency-from-input");
const currencyToInput = document.getElementById("currency-to-input");
const currencyAmountInput = document.getElementById("currency-amount-input");

const moviesButton = document.getElementById("movies-button");
const moviesDisplay = document.getElementById("movies-output");

const githubButton = document.getElementById("github-button");
const githubDisplay = document.getElementById("github-output");
const githubUsernameInput = document.getElementById("github-username-input");

const pokemonButton = document.getElementById("pokemon-button");
const pokemonDisplay = document.getElementById("pokemon-output");

async function getDogImage() {
  const response = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await response.json();
  const img = document.createElement("img");
  img.src = data.message;
  document.getElementById("dog-output").innerHTML = "";
  document.getElementById("dog-output").appendChild(img);
}

async function getCatImage() {
  const response = await fetch ("https://api.thecatapi.com/v1/images/search");
  const data = await response.json();
  const img = document.createElement("img");
  img.src = data[0].url;
  document.getElementById("cat-output").innerHTML = "";
  document.getElementById("cat-output").appendChild(img);
}

weatherButton.addEventListener("click", async () => {
  const zipCode = document.getElementById("zip-input").value;

  if (!zipCode) {
    alert("Please enter a zip code.");
    return;
  }
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?zip=${zipCode},us&appid=${weatherApiKey}&units=imperial`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Location not found');

    const data = await response.json();

    weatherDisplay.innerHTML = `
      <h3>Weather in ${data.name}</h3>
      <p>Temperature: ${data.main.temp}°F</p>
      <p>Condition: ${data.weather[0].description}</p>
    `;
  } catch (error) {
    weatherDisplay.innerHTML = '<p style="color: red">Error fetching weather data. Please try again.</p>';
  }
});

currencyButton.addEventListener("click", async () => {
  const fromCurrency = currencyFromInput.value;
  const toCurrency = currencyToInput.value;
  const amount = currencyAmountInput.value;
  
  if (!currencyFromInput.value || !currencyToInput.value) {
    alert("Please enter both 'From' and 'To' currency values.");
    return;
  }

  try {
    const url = `https://api.freecurrencyapi.com/v1/latest?apikey=${currencyApiKey}&base_currency=${fromCurrency.toUpperCase()}`;
    const response = await fetch(url);
    const result = await response.json();

    const rate = result.data[toCurrency.toUpperCase()];

    if (!rate) throw new Error('Currency not found');

    const total = (amount * rate).toFixed(2);

    currencyDisplay.innerHTML = `
      <h3>Conversion Result</h3>
      <p>${amount} ${fromCurrency.toUpperCase()} = <strong>${total} ${toCurrency.toUpperCase()}</strong></p>
      <small>Current Rate: ${rate.toFixed(4)}</small>
    `;
  } catch (error) {
    currencyDisplay.innerHTML = '<p style="color: red">Error fetching currency data. Please try again.</p>';
  }
});

moviesButton.addEventListener("click", async ()=> {
  const url = "https://api.themoviedb.org/3/movie/popular?api_key=f1726e63f9e629dd53dd15e905c728c1";
  const response = await fetch(url);
  const data = await response.json();

  const N = 5;

  moviesDisplay.innerHTML = "";
  data.results.slice(0, N).forEach(movie => {
    const div = document.createElement("div");
    div.classList.add("movie");
    div.innerHTML = `
      <img class="movie-poster" src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" />
      <h4 class="movie-title">${movie.title}</h4>
      <p class="release-date">Release Date: ${movie.release_date}</p>
      <p>Rating: ${movie.vote_average}</p>
    `;
    moviesDisplay.appendChild(div);
  });
});

githubButton.addEventListener("click", async () => {
  const username = githubUsernameInput.value;

  if (!username) {
    alert("Please enter a viable GitHub username.");
    return;
  }

  try {
    const url = `https://api.github.com/users/${username}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('User not found');

    const data = await response.json();

    githubDisplay.innerHTML = `
      <img src="${data.avatar_url}" alt="${data.login}" />
      <p>${data.bio}</p>
      <h3>Username: ${data.login}</h3>
      <p>Followers: ${data.followers}</p>
      <p>Public Repos: ${data.public_repos}</p>
    `;
  } catch (error) {
    githubDisplay.innerHTML = '<p style="color: red">Error fetching GitHub user data. Please try again.</p>';
  }
});

async function getJoke() {
  const response = await fetch ("http://www.official-joke-api.appspot.com/random_joke");
  const data = await response.json();
  const joke = document.createElement("div");
  joke.textContent = data.setup + " " + data.punchline;
  document.getElementById("joke-output").innerHTML = "";
  document.getElementById("joke-output").appendChild(joke);
}

async function getPokemon() {
  const pokemonName = document.getElementById("pokemon-input").value;

  if (!pokemonName) {
    alert("Please enter a Pokemon name.");
    return;
  }

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`);
  const data = await response.json();

  const pokemonInfo = document.createElement("div");
  pokemonInfo.classList.add("pokemon-info");
  pokemonInfo.innerHTML = `
    <h3>${data.name.toUpperCase()}</h3>
    <img src="${data.sprites.front_default}" alt="${data.name}" />
    <p>Type: ${data.types.map(type => type.type.name).join(", ")}</p>
    <p class="pokemon-stats">Stats: ${data.stats.map(stat => `${stat.stat.name}: ${stat.base_stat}`).join(", ")}</p>
    <p>Abilities: ${data.abilities.map(ability => ability.ability.name).join(", ")}</p>
  `;
  document.getElementById("pokemon-output").innerHTML = "";
  document.getElementById("pokemon-output").appendChild(pokemonInfo);
}

dogButton.addEventListener("click", getDogImage);
catButton.addEventListener("click", getCatImage);
jokeButton.addEventListener("click", getJoke);
pokemonButton.addEventListener("click", getPokemon);
