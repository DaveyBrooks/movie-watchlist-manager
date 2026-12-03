// TMDB API key used to authenticate search requests
const API_KEY = "a561754b10e90f8865b52781b7de4c9f";

// Wait for the HTML page to load before attaching events
document.addEventListener("DOMContentLoaded", function () {
    const searchBtn = document.getElementById("apiSearchBtn");
    const searchInput = document.getElementById("apiSearchInput");

    // Run search when the Search button is clicked
    searchBtn.addEventListener("click", searchMovies);

    // AI Enhancement: Allow pressing Enter inside the search box to trigger the search
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            searchMovies();
        }
    });
});

// Fetch matching movies from the TMDB API and display them
function searchMovies() {
    // Get the user's search text and remove extra spaces
    const query = document.getElementById("apiSearchInput").value.trim();
    const resultsDiv = document.getElementById("apiResults");
    const messageEl = document.getElementById("searchMessage");

    // AI Enhancement: Clear any previous inline status message
    messageEl.textContent = "";

    // Stop the search and show an inline warning if the input is empty
    if (query === "") {
        messageEl.textContent = "Please enter a movie title to search.";
        return;
    }

    // Show a temporary loading message while waiting for the API
    resultsDiv.innerHTML = "<p>Searching...</p>";

    // AI Enhancement: Use encodeURIComponent so spaces and symbols (like &) don't break the URL
    const url = "https://api.themoviedb.org/3/search/movie?api_key=" + API_KEY + "&query=" + encodeURIComponent(query);

    // Send the request to the TMDB API
    fetch(url)
        .then(function (response) {
            // AI Enhancement: Check if the server responded cleanly before reading JSON
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(function (jsonData) {
            // Clear the "Searching..." text and grab the array of movie results
            resultsDiv.innerHTML = "";
            const movies = jsonData.results;

            // Show a message if no matching movies were returned
            if (!movies || movies.length === 0) {
                resultsDiv.innerHTML = "<p>No movies found.</p>";
                return;
            }

            // Loop through each movie returned by the API
            for (let i = 0; i < movies.length; i++) {
                const item = movies[i];

                // Use the TMDB poster if available, otherwise fall back to the local image
                let poster = "images/cinema.jpg";
                if (item.poster_path) {
                    poster = "https://image.tmdb.org/t/p/w500" + item.poster_path;
                }

                // Extract the 4-digit release year if a release date exists
                let year = "N/A";
                if (item.release_date) {
                    year = item.release_date.substring(0, 4);
                }

                // Create the movie card container
                const card = document.createElement("div");
                card.className = "movie-card";

                // Create the poster image element
                const img = document.createElement("img");
                img.setAttribute("src", poster);
                img.setAttribute("alt", item.title);

                // Create the movie title heading
                const titleEl = document.createElement("h3");
                titleEl.textContent = item.title;

                // Create the release year paragraph
                const yearEl = document.createElement("p");
                yearEl.textContent = year;

                // Create the Add to Watchlist button
                const btn = document.createElement("button");
                btn.textContent = "Add to Watchlist";

                // Save the selected movie to localStorage when clicked
                btn.addEventListener("click", function () {
                    // AI Enhancement: Check data.js to prevent adding duplicate movies
                    if (movieExists(item.title, year)) {
                        messageEl.textContent = item.title + " is already in your watchlist.";
                        return;
                    }

                    // Build a movie object matching the app's saved data structure
                    const newMovie = {
                        id: Date.now(),
                        title: item.title,
                        year: year,
                        genre: "General",
                        rating: 3,
                        status: "Want to Watch",
                        favourite: false,
                        notes: "Added from search",
                        poster: poster
                    };

                    // Save the movie and update the button and inline message
                    addMovie(newMovie);
                    // AI Enhancement: Disable the button and show inline confirmation instead of alert()
                    btn.textContent = "Added";
                    btn.disabled = true;
                    messageEl.textContent = item.title + " added to your watchlist!";
                });

                // Add all elements into the card, then append the card to the page
                card.appendChild(img);
                card.appendChild(titleEl);
                card.appendChild(yearEl);
                card.appendChild(btn);
                resultsDiv.appendChild(card);
            }
        })
        // AI Enhancement: Catch network/API failures and display a friendly error message
        .catch(function () {
            resultsDiv.innerHTML = "<p>Could not load movies right now. Please check your connection and try again.</p>";
        });
}
