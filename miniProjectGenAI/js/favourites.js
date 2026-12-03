//Display favourites when the page loads
document.addEventListener('DOMContentLoaded', displayFavourites);

//Retrieve saved movies and display favourites
function displayFavourites() {

    const movies  = getMovies();
    const favouritesList = document.getElementById("favouritesList");

    // Clear existing movie cards
    favouritesList.innerHTML = "";

    //Count the number of favourite movies to use to display no favourites message if there are no favourites
    let favouriteCount = 0;

    for (let i = 0; i < movies.length; i++) {

        if (movies[i].favourite === true) {

            //for testing purposes
            //console.log(movies[i]);

            //Increase the favourite movie count
            favouriteCount++;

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

            //Create the remove from favourites button
            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove from Favourites";
            removeBtn.className = "btn-delete";

            //Remove the movie from favourites when clicked
            removeBtn.addEventListener("click", function() {

                toggleFavourite(movie.id);
                displayFavourites();

            });

            //Add all elements to the movie card
            card.appendChild(img);
            card.appendChild(titleEl);
            card.appendChild(yearEl);
            card.appendChild(genreEl);
            card.appendChild(ratingEl);
            card.appendChild(removeBtn);

            //Display the movie card on the page
            favouritesList.appendChild(card);

        }//end if

    }//end for

     //Display a message if there are no favourite movies
    if (favouriteCount === 0) {

        const message = document.createElement("p");
        message.textContent = "You have no favourite movies yet.";
        favouritesList.appendChild(message);

    }//end if
    
}//end function