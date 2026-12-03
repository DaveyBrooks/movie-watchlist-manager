# Movie Watchlist Manager

A responsive client-side web application built for the **Web Development Client Side (COMP H1035)** Mini-Project at Technological University Dublin.

## What This App Does
Movie Watchlist Manager helps users discover movies, keep track of what they want to watch, and log personal ratings, notes, and favourites in one place.

### Key Features
- **Movie Search (TMDB API):** Search for movies by title and view posters and release years dynamically.
- **Watchlist Management:** Add movies from search results or manually, mark titles as watched, filter by watch status, search by title, and remove movies from the list.
- **Favourites & Stats:** View a dedicated favourites collection and track quick dashboard stats on the home page (total movies, watched count, and favourites count).
- **Custom Movie Entry:** Manually add custom films with client-side form validation using **jQuery Validation**.
- **Persistent Storage:** Saves your watchlist and favourites in the browser using `localStorage` so your list stays intact between visits.
- **Responsive Design:** Built with CSS Flexbox and media queries to work cleanly on desktop, tablet, and mobile screens.

## Pages Included
- `index.html` – Home page and watchlist summary dashboard
- `search.html` – Live movie search powered by the TMDB API
- `watchlist.html` – Full saved watchlist with title search, status filtering, and watched/favourite/delete controls
- `favourites.html` – Dedicated view of favourited movies
- `add-movie.html` – Validated form to manually add a movie (jQuery Validation)
- `about.html` – Project overview, features, and team details

## Technologies Used
- HTML5 & CSS3 (External stylesheet, Flexbox, and responsive media queries)
- Vanilla JavaScript (Functions, Arrays, Objects, DOM Manipulation, Event Listeners, Fetch API / JSON)
- jQuery & jQuery Validation Plugin
- Browser `localStorage`
- [The Movie Database (TMDB) API](https://www.themoviedb.org/)

## Repository Structure
- `miniProjectOriginal/` – Original working web application developed without Generative AI.
- `miniProjectGenAI/` – Enhanced version developed with Generative AI assistance (adds watchlist status filtering, duplicate prevention, Enter-key search, API error handling, year-range validation, and a tablet responsive breakpoint).

## How to Run the Project
1. Download or clone this repository:
   ```bash
   git clone https://github.com/DaveyBrooks/movie-watchlist-manager.git
