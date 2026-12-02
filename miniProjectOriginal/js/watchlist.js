document.addEventListener('DOMContentLoaded', displayWatchlist);

//Retrieve saved movies
function displayWatchlist() {

    const movies = getMovies();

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

        //Add all elements to the movie card
        card.appendChild(img);

        //Display the movie card on the page
        watchlistList.appendChild(card);

    }//end for

}//end function