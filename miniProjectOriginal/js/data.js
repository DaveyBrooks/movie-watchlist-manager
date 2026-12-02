
let movies = [
    {
        id: 1,
        title: "The Dark Knight",
        year: "2008",
        genre: "Action",
        rating: 5,
        status: "Watched",
        favourite: true,
        notes: "Great film",
        poster: "images/cinema.jpg"
    },
    {
        id: 2,
        title: "Inception",
        year: "2010",
        genre: "Sci-Fi",
        rating: 5,
        status: "Want to Watch",
        favourite: false,
        notes: "Need to watch this weekend",
        poster: "images/cinema.jpg"
    }
];

function getMovies() {
    return movies;
}

function addMovie(newMovie) {
    movies.push(newMovie);
}

function deleteMovie(movieId) {
    for (let i = 0; i < movies.length; i++) {
        if (movies[i].id === movieId) {
            movies.splice(i, 1);
            break;
        }
    }
}

function searchSavedMovies(searchTerm) {
    const results = [];
    const query = searchTerm.toLowerCase();

    for (let i = 0; i < movies.length; i++) {
        const title = movies[i].title.toLowerCase();

        if (title.includes(query)) {
            results.push(movies[i]);
        }
    }

    return results;
}

function toggleWatched(movieId) {
    for (let i = 0; i < movies.length; i++) {
        if (movies[i].id === movieId) {
            if (movies[i].status === "Watched") {
                movies[i].status = "Want to Watch";
            } else {
                movies[i].status = "Watched";
            }
            break;
        }
    }
}

function toggleFavourite(movieId) {
    for (let i = 0; i < movies.length; i++) {
        if (movies[i].id === movieId) {
            if (movies[i].favourite === true) {
                movies[i].favourite = false;
            } else {
                movies[i].favourite = true;
            }
            break;
        }
    }
}
