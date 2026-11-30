document.addEventListener("DOMContentLoaded", function () {
    var movies = getMovies();
    var watched = 0;
    var favs = 0;

    for (var i = 0; i < movies.length; i++) {
        if (movies[i].status === "Watched") watched++;
        if (movies[i].favourite === true) favs++;
    }

    document.getElementById("totalCount").textContent = movies.length;
    document.getElementById("watchedCount").textContent = watched;
    document.getElementById("favCount").textContent = favs;
});