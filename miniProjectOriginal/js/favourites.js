//Display favourites when the page loads
document.addEventListener('DOMContentLoaded', displayFavourites);

//Retrieve saved movies and find favourites
function displayFavourites() {

    const movies  = getMovies();

    for (let i = 0; i < movies.length; i++) {

        if (movies[i].favourite === true) {

            console.log(movies[i]);
            
        }//end if

    }//end for
    
}//end function