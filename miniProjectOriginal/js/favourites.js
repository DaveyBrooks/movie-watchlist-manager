//Display favourites when the page loads
document.addEventListener('DOMContentLoaded', displayFavourites);

//Retrieve saved movies and find favourites
function displayFavourites() {

    const movies  = getMovies();
    const favouritesList = document.getElementById("favouritesList");

    // Clear existing movie cards
    favouritesList.innerHTML = "";

    for (let i = 0; i < movies.length; i++) {

        if (movies[i].favourite === true) {

            //for testing purposes
            //console.log(movies[i]);

            const movie = movies[i];
            
            // Create a div for the movie card
            const card = document.createElement("div");

            // Apply the existing movie card CSS styling
            card.className = "movie-card";

            // Create the movie poster
            const img = document.createElement("img");
            img.setAttribute("src", movie.poster);
            img.setAttribute("alt", movie.title);

            // Add all elements to the movie card
            card.appendChild(img);

            // Display the movie card on the page
            favouritesList.appendChild(card);

        }//end if

    }//end for
    
}//end function