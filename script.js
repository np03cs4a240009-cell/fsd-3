const API_URL = 'http://localhost:3000/movies';
.catch(error => console.error('Error fetching movies:', error));
}
fetchMovies();


searchInput.addEventListener('input', function() {
const searchTerm = searchInput.value.toLowerCase();


const filteredMovies = allMovies.filter(movie => {
const titleMatch = movie.title.toLowerCase().includes(searchTerm);
const genreMatch = movie.genre.toLowerCase().includes(searchTerm);
return titleMatch || genreMatch;
});


renderMovies(filteredMovies);
});


form.addEventListener('submit', function(event) {
event.preventDefault();


const newMovie = {
title: document.getElementById('title').value,
genre: document.getElementById('genre').value,
year: parseInt(document.getElementById('year').value)
};


fetch(API_URL, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(newMovie),
})
.then(response => response.json())
.then(() => {
form.reset();
fetchMovies();
})
.catch(error => console.error('Error adding movie:', error));
});


function editMoviePrompt(id, currentTitle, currentYear, currentGenre) {
const newTitle = prompt('Enter new Title:', currentTitle);
const newYearStr = prompt('Enter new Year:', currentYear);
const newGenre = prompt('Enter new Genre:', currentGenre);


if (newTitle && newYearStr && newGenre) {
const updatedMovie = {
id: id,
title: newTitle,
year: parseInt(newYearStr),
genre: newGenre
};
updateMovie(id, updatedMovie);
}
}


function updateMovie(movieId, updatedMovieData) {
fetch(`${API_URL}/${movieId}`, {
method: 'PUT',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(updatedMovieData),
})
.then(response => response.json())
.then(() => fetchMovies())
.catch(error => console.error('Error updating movie:', error));
}


function deleteMovie(movieId) {
fetch(`${API_URL}/${movieId}`, {
method: 'DELETE'
})
.then(() => fetchMovies())
.catch(error => console.error('Error deleting movie:', error));
}