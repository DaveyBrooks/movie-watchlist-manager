// Display the watchlist when the page loads
document.addEventListener("DOMContentLoaded", function () {
    displayWatchlist();

    // Get the search input and status filter dropdown
    const searchInput = document.getElementById("watchlistSearch");
    // AI Enhancement: Get the status filter dropdown element
    const statusFilter = document.getElementById("statusFilter");

    // Update the watchlist whenever the user types in the search box
    searchInput.addEventListener("input", displayWatchlist);

    // AI Enhancement: Update the watchlist whenever the selected status changes
    statusFilter.addEventListener("change", displayWatchlist);
});

// Retrieve and display movies matching both the search term and status filter
function displayWatchlist() {
    // Get the current search text and selected status filter
    const searchTerm = document.getElementById("watchlistSearch").value;
    // AI Enhancement: Read the selected option ("All", "Want to Watch", or "Watched")
    const selectedStatus = document.getElementById("statusFilter").value;

    // Retrieve saved movies matching the search term using data.js
    const searchedMovies = searchSavedMovies(searchTerm);

    // AI Enhancement: Filter the search results by the selected watch status
    const movies = [];
    for (let i = 0; i < searchedMovies.length; i++) {
        if (selectedStatus === "All" || searchedMovies[i].status === selectedStatus) {
            movies.push(searchedMovies[i]);
        }
    }

    const watchlistList = document.getElementById("watchlistList");

    // Clear any existing movie cards before re-rendering
    watchlistList.innerHTML = "";

    // Loop through the matching movies and build a card for each one
    for (let i = 0; i < movies.length; i++) {
        const movie = movies[i];

        // Create the movie card container and apply CSS styling
        const card = document.createElement("div");
        card.className = "movie-card";

        // Create the movie poster image
        const img = document.createElement("img");
        img.setAttribute("src", movie.poster);
        img.setAttribute("alt", movie.title);

        // Create the movie title heading
        const titleEl = document.createElement("h3");
        titleEl.textContent = movie.title;

        // Create the release year paragraph
        const yearEl = document.createElement("p");
        yearEl.textContent = "Year: " + movie.year;

        // Create the genre paragraph
        const genreEl = document.createElement("p");
        genreEl.textContent = "Genre: " + movie.genre;

        // Create the rating paragraph
        const ratingEl = document.createElement("p");
        ratingEl.textContent = "Rating: " + movie.rating;

        // Create the watch status paragraph
        const statusEl = document.createElement("p");
        statusEl.textContent = "Status: " + movie.status;

        // Create the watched status toggle button
        const watchedBtn = document.createElement("button");
        if (movie.status === "Watched") {
            watchedBtn.textContent = "Mark as Want to Watch";
        } else {
            watchedBtn.textContent = "Mark as Watched";
        }

        // Toggle the movie's watched status and refresh the list when clicked
        watchedBtn.addEventListener("click", function () {
            toggleWatched(movie.id);
            displayWatchlist();
        });

        // Create the favourite toggle button
        const favouriteBtn = document.createElement("button");
        if (movie.favourite === true) {
            favouriteBtn.textContent = "Remove from Favourites";
        } else {
            favouriteBtn.textContent = "Add to Favourites";
        }

        // Toggle the movie's favourite status and refresh the list when clicked
        favouriteBtn.addEventListener("click", function () {
            toggleFavourite(movie.id);
            displayWatchlist();
        });

        // Create the delete movie button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete Movie";
        deleteBtn.className = "btn-delete";

        // Delete the movie from localStorage and refresh the list when clicked
        deleteBtn.addEventListener("click", function () {
            deleteMovie(movie.id);
            displayWatchlist();
        });

        // Add all elements into the movie card
        card.appendChild(img);
        card.appendChild(titleEl);
        card.appendChild(yearEl);
        card.appendChild(genreEl);
        card.appendChild(ratingEl);
        card.appendChild(statusEl);
        card.appendChild(watchedBtn);
        card.appendChild(favouriteBtn);
        card.appendChild(deleteBtn);

        // Display the movie card on the page
        watchlistList.appendChild(card);
    }

    // Display a message if no movies are found
    if (movies.length === 0) {
        const message = document.createElement("p");

        // Check if the watchlist is completely empty or if no movies matched the search/filter
        if (getMovies().length === 0) {
            message.textContent = "You have no movies in your watchlist yet.";
        } else {
            message.textContent = "No movies match your search or filter.";
        }

        watchlistList.appendChild(message);
    }
}
