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

        //*****Watched Status Button***** */

        //Create the watched status button
        const watchedBtn = document.createElement("button");

        //Set the button text based on the current movie status
        if (movie.status === "Watched") {

            watchedBtn.textContent = "Mark as Want to Watch";

        } else {

            watchedBtn.textContent = "Mark as Watched";

        }//end if

        //Change the movie status when the button is clicked
        watchedBtn.addEventListener("click", function() {

            toggleWatched(movie.id);
            displayWatchlist();

        });

        //*****Favourite Button***** */

        //Create the favourite button
        const favouriteBtn = document.createElement("button");

        //Set the button text based on the favourite status
        if (movie.favourite === true) {

            favouriteBtn.textContent = "Remove from Favourites";

        } else {

            favouriteBtn.textContent = "Add to Favourites";

        }//end else

         //Change the favourite status when the button is clicked
        favouriteBtn.addEventListener("click", function() {

            toggleFavourite(movie.id);
            displayWatchlist();

        });  
        
        //*****Delete Movie Button*****

        //Create the delete movie button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete Movie";
        deleteBtn.className = "btn-delete";

        //Delete the movie when the button is clicked
        deleteBtn.addEventListener("click", function() {

            deleteMovie(movie.id);
            displayWatchlist();

        });

        //Add all elements to the movie card
        card.appendChild(img);
        card.appendChild(titleEl);
        card.appendChild(yearEl);
        card.appendChild(genreEl);
        card.appendChild(ratingEl);
        card.appendChild(statusEl);
        card.appendChild(watchedBtn);
        card.appendChild(favouriteBtn);
        card.appendChild(deleteBtn);

        //Display the movie card on the page
        watchlistList.appendChild(card);

    }//end for

    //Display a message if no movies are found
    if (movies.length === 0) {

        const message = document.createElement("p");

        //Check if the watchlist is empty
        if (getMovies().length === 0) {

            message.textContent = "You have no movies in your watchlist yet.";

        } else {

            message.textContent = "No movies match your search.";

        }//end if

        watchlistList.appendChild(message);

    }//end if

}//end function

