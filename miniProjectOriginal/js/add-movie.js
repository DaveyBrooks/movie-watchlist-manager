//waits until the HTML document is ready before running jQuery code
$(document).ready(function() {

    $("#addMovieForm").validate({
        rules: {
            movieTitle: {
                required: true
            },
            movieYear: {
                required: true,
                digits: true
            },
            movieGenre: {
                required: true
            },
            movieRating: {
                required: true
            }
        },
        messages: {
            movieTitle: "Please enter a movie title.",
            movieYear: {
                required: "Please enter a release year.",
                digits: "Please enter a valid year."
            },
            movieGenre: "Please select a genre.",
            movieRating: "Please select a rating."
        },
        submitHandler: function(form) {
            
            const title = document.getElementById("movieTitle").value;
            const year = document.getElementById("movieYear").value;
            const genre = document.getElementById("movieGenre").value;
            const rating = document.getElementById("movieRating").value;
            const status = document.querySelector('input[name="movieStatus"]:checked').value;
            const favourite = document.getElementById("movieFavourite").checked;
            const notes = document.getElementById("movieNotes").value;

            const newMovie = {
                id: Date.now(),
                title: title,
                year: year,
                genre: genre,
                rating: Number(rating),
                status: status,
                favourite: favourite,
                notes: notes,
                poster: "images/cinema.jpg"
            };

            addMovie(newMovie);

            document.getElementById("formMessage").textContent = "Movie added successfully!";

            form.reset();

        }
    });

});