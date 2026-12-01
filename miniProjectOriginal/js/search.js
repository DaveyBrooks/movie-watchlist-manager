

const API_KEY = "a561754b10e90f8865b52781b7de4c9f";

// Wait for the HTML page to load before attaching the button event
document.addEventListener("DOMContentLoaded", function () {
    const searchBtn = document.getElementById("apiSearchBtn");
    searchBtn.addEventListener("click", searchMovies);
});

// Fetch matching movies from the TMDB API
function searchMovies() {
    const query = document.getElementById("apiSearchInput").value.trim();
    const resultsDiv = document.getElementById("apiResults");

    // Stop if the search box is empty
    if (query === "") {
        alert("Please enter a movie title to search.");
        return;
    }

    resultsDiv.innerHTML = "<p>Searching...</p>";

    const url = "https://api.themoviedb.org/3/search/movie?api_key=" + API_KEY + "&query=" + query;

    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (jsonData) {
            console.log(jsonData);
            resultsDiv.innerHTML = "";

            const movies = jsonData.results;

            if (!movies || movies.length === 0) {
                resultsDiv.innerHTML = "<p>No movies found.</p>";
                return;
            }

            for (let i = 0; i < movies.length; i++) {
                const item = movies[i];

                // Use the TMDB poster or fall back to the local image
                let poster = "images/cinema.jpg";
                if (item.poster_path) {
                    poster = "https://image.tmdb.org/t/p/w500" + item.poster_path;
                }

                // Get the 4-digit release year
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

                // Create the title and year elements
                const titleEl = document.createElement("h3");
                titleEl.textContent = item.title;

                const yearEl = document.createElement("p");
                yearEl.textContent = year;

                // Create the Add to Watchlist button
                const btn = document.createElement("button");
                btn.textContent = "Add to Watchlist";

                btn.addEventListener("click", function () {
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

                    addMovie(newMovie);
                    alert(item.title + " added to your watchlist!");
                });

                // Add all elements into the card, then append the card to the page
                card.appendChild(img);
                card.appendChild(titleEl);
                card.appendChild(yearEl);
                card.appendChild(btn);
                resultsDiv.appendChild(card);
            }
        });
}