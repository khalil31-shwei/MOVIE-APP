// Données des films (simulation d'une API)
const moviesData = [
    {
        id: 1,
        title: "The Matrix",
        year: 1999,
        genre: "Sci-Fi",
        rating: 8.7,
        poster: "https://m.media-amazon.com/images/I/613ypTLZHsL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        id: 2,
        title: "Inception",
        year: 2010,
        genre: "Thriller",
        rating: 8.8,
        poster: "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg"
    },
    {
        id: 3,
        title: "Interstellar",
        year: 2014,
        genre: "Sci-Fi",
        rating: 8.6,
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDdOeoELNoYyOroiDzzgpUSsfcpQkQmhhBiw&s"
    },
    {
        id: 4,
        title: "The Dark Knight",
        year: 2008,
        genre: "Action",
        rating: 9.0,
        poster: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b746b920949863.562f3d03ca0b8.jpg"
    },
    {
        id: 5,
        title: "Pulp Fiction",
        year: 1994,
        genre: "Crime",
        rating: 8.9,
        poster: "https://imusic.b-cdn.net/images/item/original/043/5060223762043.jpg?pulp-fiction-2011-pulp-fiction-dvd&class=scaled&v=1647662197"
    },
    {
        id: 6,
        title: "The Godfather",
        year: 1972,
        genre: "Crime",
        rating: 9.2,
        poster: "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_.jpg"
    },
    {
        id: 7,
        title: "Forrest Gump",
        year: 1994,
        genre: "Drama",
        rating: 8.8,
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN_76EybIyj6iIRPGoLg-VPRDJLX74ydCKbQ&s"
    },
    {
        id: 8,
        title: "The Shawshank Redemption",
        year: 1994,
        genre: "Drama",
        rating: 9.3,
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh05g0wfCouAv19k0wYHSfXohSajC3fIhrWQ&s"
    },
    {
        id: 9,
        title: "Titanic",
        year: 1997,
        genre: "Romance",
        rating: 7.8,
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcPo7hWjZaxlf0KNVSRGouEHiI0eB5XZgH9Q&s"
    },
    {
        id: 10,
        title: "Avatar",
        year: 2009,
        genre: "Sci-Fi",
        rating: 7.8,
        poster: "https://m.media-amazon.com/images/S/pv-target-images/48448d3f65992c3c9da909933f7fa659efe20d88becd4b62459bc62e0da1889a.jpg"
    },
    {
        id: 11,
        title: "Gladiator",
        year: 2000,
        genre: "Action",
        rating: 8.5,
        poster: "https://images.justwatch.com/poster/177173632/s718/gladiator-2000.jpg"
    },
    {
        id: 12,
        title: "The Lion King",
        year: 1994,
        genre: "Animation",
        rating: 8.5,
        poster: "https://play-lh.googleusercontent.com/YMkscfkxtVS8yNtCO8ieucgIgbe7Yv_ZlGMr1ytnY5UCVbygLPHR05d-KNXNQ3sgfphh"
    },
    {
        id: 13,
        title: "Jurassic Park",
        year: 1993,
        genre: "Adventure",
        rating: 8.1,
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGyQHA4cD7r9ieToLXoNDEbhJLIHpe_UQUfg&s"
    },
    {
        id: 14,
        title: "The Avengers",
        year: 2012,
        genre: "Action",
        rating: 8.0,
        poster: "https://m.media-amazon.com/images/I/71Sb4AfzGTL._SL1000_.jpg"
    },
    {
        id: 15,
        title: "Casablanca",
        year: 1942,
        genre: "Romance",
        rating: 8.5,
        poster: "https://play-lh.googleusercontent.com/5PYQe_r7H4cppJXvaTTa84Uqoizb7GiJT77F6xCaqh1wdCMgKyj5og9aUe3LIdAGLWvb=w240-h480-rw"
    }
];

// DOM elements
const movieContainer = document.getElementById('moviesGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.getElementById('filterButtons');

// Get unique genres from movies data
const genres = [...new Set(moviesData.map(movie => movie.genre))];

// Create genre filter buttons
function createGenreButtons() {
    filterButtons.innerHTML = '<button class="filter-btn active" data-genre="all">Tous</button>';

    genres.forEach(genre => {
        const button = document.createElement('button');
        button.className = 'filter-btn';
        button.setAttribute('data-genre', genre);
        button.textContent = genre;
        filterButtons.appendChild(button);
    });
}

// Display movies
function displayMovies(movies) {
    movieContainer.innerHTML = '';

    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-year">${movie.year}</p>
                <div class="movie-genres">
                    <span class="genre-tag">${movie.genre}</span>
                </div>
                <div class="movie-rating">
                    <span class="rating-stars">⭐</span>
                    <span class="rating-value">${movie.rating}/10</span>
                </div>
            </div>
        `;
        movieContainer.appendChild(movieCard);
    });
}

// Filter movies by search term and genre
function filterMovies(selectedGenre = 'all') {
    const searchTerm = searchInput.value.toLowerCase();

    let filteredMovies = moviesData.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
        const matchesGenre = selectedGenre === 'all' || movie.genre === selectedGenre;
        return matchesSearch && matchesGenre;
    });

    displayMovies(filteredMovies);
}

// Handle genre filter clicks
function handleGenreFilter(event) {
    if (event.target.classList.contains('filter-btn')) {
        // Remove active class from all buttons
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        event.target.classList.add('active');

        // Filter movies by selected genre
        const selectedGenre = event.target.getAttribute('data-genre');
        filterMovies(selectedGenre);
    }
}

// Event listeners
searchInput.addEventListener('input', () => {
    const activeGenre = document.querySelector('.filter-btn.active').getAttribute('data-genre');
    filterMovies(activeGenre);
});

filterButtons.addEventListener('click', handleGenreFilter);

// Initialize the app
createGenreButtons();
displayMovies(moviesData);