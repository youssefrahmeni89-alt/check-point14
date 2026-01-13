const moviesContainer = document.getElementById('moviesContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const themeToggle = document.getElementById('themeToggle');

const API_KEY = 'YOUR_OMDB_API_KEY';

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark')
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});


function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';

  const poster = document.createElement('img');
  poster.src = movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/220x300?text=No+Image";
  poster.alt = movie.Title;

  const title = document.createElement('h3');
  title.textContent = movie.Title;

  const year = document.createElement('p');
  year.textContent = `Year: ${movie.Year}`;

  const type = document.createElement('p');
  type.textContent = `Type: ${movie.Type}`;

  card.append(poster, title, year, type);
  return card;
}


async function fetchMovies(query) {
  moviesContainer.innerHTML = '<p>Loading...</p>';
  const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
  const data = await res.json();
  moviesContainer.innerHTML = '';

  if (data.Search) {
    data.Search.forEach(movie => {
      moviesContainer.appendChild(createMovieCard(movie));
    });
  } else {
    moviesContainer.innerHTML = '<p>No movies found.</p>';
  }
}


searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query) fetchMovies(query);
});


fetchMovies('Avengers');