//Display favourites when the page loads
document.addEventListener('DOMContentLoaded', displayFavourites);

//Retrieve saved movies
function displayFavourites() {

    const movies  = getMovies();
    
    console.log(movies);
    
}//end function