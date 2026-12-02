
const STORAGE_KEY = "movies";

// Get all saved movies from localStorage
function getMovies() {
    const storedMovies = localStorage.getItem(STORAGE_KEY);

    if (storedMovies === null) {
        return [];
    }

    return JSON.parse(storedMovies);
}

// Save the updated movies array back to localStorage
function saveMovies(movies) {
    const jsonString = JSON.stringify(movies);
    localStorage.setItem(STORAGE_KEY, jsonString);
}

// Add a new movie object to the saved array
function addMovie(newMovie) {
    const movies = getMovies();
    movies.push(newMovie);
    saveMovies(movies);
}

// Remove a movie from the saved array by its ID
function deleteMovie(movieId) {
    const movies = getMovies();

    for (let i = 0; i < movies.length; i++) {
        if (movies[i].id === movieId) {
            movies.splice(i, 1);
            break;
        }
    }

    saveMovies(movies);
}

// Search saved movies by title and return matching results
function searchSavedMovies(searchTerm) {
    const movies = getMovies();
    const results = [];
    const query = searchTerm.toLowerCase();

    for (let i = 0; i < movies.length; i++) {
        const title = movies[i].title.toLowerCase();

        if (title.includes(query)) {
            results.push(movies[i]);
        }
    }

    return results;
}

// Switch a movie's status between "Want to Watch" and "Watched"
function toggleWatched(movieId) {
    const movies = getMovies();

    for (let i = 0; i < movies.length; i++) {
        if (movies[i].id === movieId) {
            if (movies[i].status === "Watched") {
                movies[i].status = "Want to Watch";
            } else {
                movies[i].status = "Watched";
            }
            break;
        }
    }

    saveMovies(movies);
}

// Switch a movie's favourite value between true and false
function toggleFavourite(movieId) {
    const movies = getMovies();

    for (let i = 0; i < movies.length; i++) {
        if (movies[i].id === movieId) {
            if (movies[i].favourite === true) {
                movies[i].favourite = false;
            } else {
                movies[i].favourite = true;
            }
            break;
        }
    }

    saveMovies(movies);
}
