//Display watchlist when the page loads
document.addEventListener('DOMContentLoaded', function() {

    displayWatchlist();

    //Get the search input
    const searchInput = document.getElementById("watchlistSearch");

    //Update the watchlist when the user types
    searchInput.addEventListener("input", displayWatchlist);

});

//Retrieve and display movies matching the search term
function displayWatchlist() {

    //const movies = getMovies();

    //Retrieve the search term entered by the user
    const searchTerm = document.getElementById("watchlistSearch").value;

    //Retrieve movies matching the search term
    const movies = searchSavedMovies(searchTerm);

    //For testing purposes
    //console.log(movies);

    const watchlistList = document.getElementById("watchlistList");

    //Clear existing movie cards
    watchlistList.innerHTML = "";

    for (let i = 0; i < movies.length; i++) {

        const movie = movies[i];

        //Create a div for the movie card
        const card = document.createElement("div");

        //Apply the existing movie card CSS styling
        card.className = "movie-card";

        //Create the movie poster
        const img = document.createElement("img");
        img.setAttribute("src", movie.poster);
        img.setAttribute("alt", movie.title);

        //Create the movie title
        const titleEl = document.createElement("h3");
        titleEl.textContent = movie.title;

        //Create the release year
        const yearEl = document.createElement("p");
        yearEl.textContent = "Year: " + movie.year;

        //Create the genre
        const genreEl = document.createElement("p");
        genreEl.textContent = "Genre: " + movie.genre;

        //Create the rating
        const ratingEl = document.createElement("p");
        ratingEl.textContent = "Rating: " + movie.rating;

        //Create the movie status
        const statusEl = document.createElement("p");
        statusEl.textContent = "Status: " + movie.status;

        //Add all elements to the movie card
        card.appendChild(img);
        card.appendChild(titleEl);
        card.appendChild(yearEl);
        card.appendChild(genreEl);
        card.appendChild(ratingEl);
        card.appendChild(statusEl);

        //Display the movie card on the page
        watchlistList.appendChild(card);

    }//end for

}//end function