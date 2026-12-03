// Key name used to store and retrieve the movies array in localStorage
const STORAGE_KEY = "movies";

// Get all saved movies from localStorage
function getMovies() {
    // Read the stored JSON string from the browser
    const storedMovies = localStorage.getItem(STORAGE_KEY);

    // Return an empty array if no movies have been saved yet
    if (storedMovies === null) {
        return [];
    }

    // Convert the JSON string back into a JavaScript array of movie objects
    return JSON.parse(storedMovies);
}

// Save the updated movies array back to localStorage
function saveMovies(movies) {
    // Convert the array into a JSON string so localStorage can store it
    const jsonString = JSON.stringify(movies);
    localStorage.setItem(STORAGE_KEY, jsonString);
}

// Add a new movie object to the saved array
function addMovie(newMovie) {
    // Load the current list, push the new movie, and save it back
    const movies = getMovies();
    movies.push(newMovie);
    saveMovies(movies);
}

// Remove a movie from the saved array by its ID
function deleteMovie(movieId) {
    const movies = getMovies();

    // Loop through the array to find the matching movie ID
    for (let i = 0; i < movies.length; i++) {
        if (movies[i].id === movieId) {
            // Remove 1 item at index i and stop the loop
            movies.splice(i, 1);
            break;
        }
    }

    // Save the updated array without the deleted movie
    saveMovies(movies);
}

// Search saved movies by title and return matching results
function searchSavedMovies(searchTerm) {
    const movies = getMovies();
    const results = [];
    // Convert search text to lowercase for a case-insensitive match
    const query = searchTerm.toLowerCase();

    // Loop through all saved movies and collect any titles that contain the query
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

    // Find the movie by ID and flip its status value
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

    // Save the updated status back to localStorage
    saveMovies(movies);
}

// Switch a movie's favourite value between true and false
function toggleFavourite(movieId) {
    const movies = getMovies();

    // Find the movie by ID and flip its favourite boolean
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

    // Save the updated favourite value back to localStorage
    saveMovies(movies);
}

// AI Enhancement: Check if a movie with the same title and year already exists to prevent duplicates
function movieExists(title, year) {
    const movies = getMovies();
    // Convert the title to lowercase so matching is not case-sensitive
    const targetTitle = title.toLowerCase();

    // Loop through saved movies and compare both title and release year
    for (let i = 0; i < movies.length; i++) {
        if (movies[i].title.toLowerCase() === targetTitle && String(movies[i].year) === String(year)) {
            return true;
        }
    }

    // Return false if no matching movie was found
    return false;
}
