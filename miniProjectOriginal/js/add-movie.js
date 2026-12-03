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
        }
    });

});