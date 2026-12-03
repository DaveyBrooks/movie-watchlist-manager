// Wait until the HTML document is fully loaded before running jQuery validation
$(document).ready(function () {

    // Attach jQuery Validation rules and messages to the Add Movie form
    $("#addMovieForm").validate({
        rules: {
            movieTitle: {
                required: true
            },
            movieYear: {
                required: true,
                digits: true,
                // AI Enhancement: Restrict release year to a realistic range
                min: 1888,
                max: 2030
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
                digits: "Please enter a valid year.",
                // AI Enhancement: Custom error messages for out-of-range years
                min: "Please enter a year from 1888 onwards.",
                max: "Please enter a year up to 2030."
            },
            movieGenre: "Please select a genre.",
            movieRating: "Please select a rating."
        },

        // Runs only when all form fields pass validation
        submitHandler: function (form) {
            // Read the values entered by the user from each form input
            const title = document.getElementById("movieTitle").value;
            const year = document.getElementById("movieYear").value;
            const genre = document.getElementById("movieGenre").value;
            const rating = document.getElementById("movieRating").value;
            const status = document.querySelector('input[name="movieStatus"]:checked').value;
            const favourite = document.getElementById("movieFavourite").checked;
            const notes = document.getElementById("movieNotes").value;

            // Create a new movie object with a unique timestamp ID and default poster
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

            // Save the new movie object to localStorage using data.js
            addMovie(newMovie);

            // Display a confirmation message on the page
            document.getElementById("formMessage").textContent = "Movie added successfully!";

            // Clear all form fields after saving
            form.reset();
        }
    });

});
