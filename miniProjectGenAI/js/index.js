// Wait until HTML is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    displayStats();
});

// Count total, watched, and favourites and then display
function displayStats() {
    const movies = getMovies();
    let watched = 0;
    let favs = 0;

    for (let i = 0; i < movies.length; i++) {
        if (movies[i].status === "Watched") {
            watched++;
        }
        if (movies[i].favourite === true) {
            favs++;
        }
    }

    document.getElementById("totalCount").textContent = movies.length;
    document.getElementById("watchedCount").textContent = watched;
    document.getElementById("favCount").textContent = favs;
}
