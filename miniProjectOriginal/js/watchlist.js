document.addEventListener('DOMContentLoaded', displayWatchlist);

//Retrieve saved movies
function displayWatchlist() {

    const movies = getMovies();

    //For testing purposes
    console.log(movies);

}//end function