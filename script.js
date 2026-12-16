console.log("Welcome to my portfolio!");
const aboutSection = document.querySelector("#about");

let heartInterval;

function createHeart() {
    const heart = document.createElement("span");

    heart.textContent = "♡";
    heart.classList.add("floating-heart");

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 25) + "px";
    heart.style.animationDuration = (3 + Math.random() * 2) + "s";

    document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
    }, 5000);
}
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            if (!heartInterval) {
                createHeart();
                heartInterval = setInterval(createHeart, 400);
            }
         } else {
            clearInterval(heartInterval);
            heartInterval = null;
        }
    });
}, {
    threshold: 0.3
});

observer.observe(aboutSection);

const favoritesTrack = document.getElementById("favoritesTrack");
const favoritesPrev = document.getElementById("favoritesPrev");
const favoritesNext = document.getElementById("favoritesNext");
const favoritesPage = document.getElementById("favoritesPage");

let currentFavorite = 0;
const totalFavorites = 3;

function updateFavorites() {
    favoritesTrack.style.transform =
        `translateX(-${currentFavorite * (100 / totalFavorites)}%)`;

    favoritesPage.textContent =
        `0${currentFavorite + 1} / 0${totalFavorites}`;

    favoritesPrev.disabled = currentFavorite === 0;
    favoritesNext.disabled = currentFavorite === totalFavorites - 1;

    favoritesPrev.style.opacity =
        currentFavorite === 0 ? "0.4" : "1";

    favoritesNext.style.opacity =
        currentFavorite === totalFavorites - 1 ? "0.4" : "1";
}

favoritesNext.addEventListener("click", () => {
    if (currentFavorite < totalFavorites - 1) {
        currentFavorite++;
        updateFavorites();
    }
});

favoritesPrev.addEventListener("click", () => {
    if (currentFavorite > 0) {
        currentFavorite--;
        updateFavorites();
    }
});

// SWIPE LEFT AND RIGHT

let touchStartX = 0;
let touchEndX = 0;

favoritesTrack.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
});

favoritesTrack.addEventListener("touchend", (event) => {
    touchEndX = event.changedTouches[0].screenX;

    const swipeDistance = touchStartX - touchEndX;

    if (swipeDistance > 50 && currentFavorite < totalFavorites - 1) {
        currentFavorite++;
        updateFavorites();
    }

    if (swipeDistance < -50 && currentFavorite > 0) {
        currentFavorite--;
        updateFavorites();
    }
});

updateFavorites();

const favoriteColors = [
    "#f8dce6",
    "#e8e8e8",
    "#ffffff"
];

document.querySelector(".favorites-section").style.backgroundColor =
    favoriteColors[currentFavorite];

document.querySelector(".favorites-section").style.backgroundColor =
    favoriteColors[currentFavorite];


const songs = [
    {
        title: "Break from Toronto",
        artist: "PARTYNEXTDOOR",
        src: "break-from-toronto.mp4"
    },
    {
        title: "Selfish",
        artist: "PnB Rock",
        src: "selfish.mp4"
    },
    {
        title: "Ballin'",
        artist: "PARTYNEXTDOOR",
        src: "ballin.mp4"
    },
    {
        title: "Close to Me",
        artist: "Ellie Goulding",
        src: "close-to-me.mp4"
    }
];

const audioPlayer = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const currentCover = document.getElementById("currentCover");
const albumCarousel = document.getElementById("albumCarousel");


const musicListBtn = document.getElementById("musicListBtn");
const favoriteBtn = document.getElementById("favoriteBtn");


const playlistPanel = document.getElementById("playlistPanel");
const playlistSongs = document.getElementById("playlistSongs");
const closePlaylist = document.getElementById("closePlaylist");

musicListBtn.addEventListener("click", () => {
    playlistSongs.innerHTML = songs.map((song, index) => `
        <button class="playlist-song" data-index="${index}">
            ♫ ${song.title}
            <br>
            <small>${song.artist}</small>
        </button>
    `).join("");

    playlistPanel.classList.toggle("show");

    playlistSongs.querySelectorAll(".playlist-song").forEach(button => {
        button.addEventListener("click", () => {
            currentSong = Number(button.dataset.index);
            loadSong(currentSong);
            updateAlbumCarousel();
            playSong();
            playlistPanel.classList.remove("show");
        });
    });
});

closePlaylist.addEventListener("click", () => {
    playlistPanel.classList.remove("show");
});

let favoriteSongs = [];

favoriteBtn.addEventListener("click", () => {
    if (favoriteSongs.includes(currentSong)) {
        favoriteSongs = favoriteSongs.filter(index => index !== currentSong);
        favoriteBtn.textContent = "♡";
        favoriteBtn.title = "Add to Favorites";
    } else {
        favoriteSongs.push(currentSong);
        favoriteBtn.textContent = "♥";
        favoriteBtn.title = "Remove from Favorites";
    }
});


let currentSong = 0;

function loadSong(index) {

    const song = songs[index];
    audioPlayer.src = song.src;
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    currentCover.src = `covers/cover${index + 1}.jpg`;
    favoriteBtn.textContent = favoriteSongs.includes(index) ? "♥" : "♡";
}

function playSong() {
    audioPlayer.play()
        .then(() => {
            playBtn.textContent = "❚❚";
        })
        .catch(() => {
            console.log("Unable to play this audio file.");
        });
}

function pauseSong() {
    audioPlayer.pause();
    playBtn.textContent = "▶";
}

function updateAlbumCarousel() {

    if (!albumCarousel.dataset.ready) {
        albumCarousel.innerHTML = songs.map((song, index) => `
            <button class="album-card" data-index="${index}">
                <img src="covers/cover${index + 1}.jpg" alt="${song.title}">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </button>
        `).join("");

        albumCarousel.dataset.ready = "true";

        albumCarousel.querySelectorAll(".album-card").forEach(card => {
            card.addEventListener("click", () => {
                const selected = Number(card.dataset.index);
                changeSong(selected - currentSong);
            });
        });
    }

    const cards = albumCarousel.querySelectorAll(".album-card");

    cards.forEach((card, index) => {
        let offset = (index - currentSong + songs.length) % songs.length;

        if (offset > songs.length / 2) {
            offset -= songs.length;
        }

        const angle = offset * 90;
        const radians = angle * Math.PI / 180;

        const x = Math.sin(radians) * 230;
        const z = Math.cos(radians) * 180;
        const scale = offset === 0 ? 1.1 : 0.75;
        const opacity = offset === 0 ? 1 : 0.7;

        card.style.transform =
            `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) scale(${scale})`;

        card.style.opacity = opacity;
        card.style.zIndex = Math.round(z + 200);
    });
}


function changeSong(direction) {
    currentSong = (currentSong + direction + songs.length) % songs.length;

    loadSong(currentSong);
    updateAlbumCarousel();
    playSong();
}

playBtn.addEventListener("click", () => {
    if (audioPlayer.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

nextBtn.addEventListener("click", () => changeSong(1));
prevBtn.addEventListener("click", () => changeSong(-1));

audioPlayer.addEventListener("ended", () => {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    updateAlbumCarousel();
    playSong();
});

audioPlayer.addEventListener("pause", () => {
    playBtn.textContent = "▶";
});

audioPlayer.addEventListener("play", () => {
    playBtn.textContent = "❚❚";
});

loadSong(currentSong);
updateAlbumCarousel();

const movies = [
    { title: "Mean Girls", image: "movies/movie1.jpg" },
    { title: "Clueless", image: "movies/movie2.jpg" },
    { title: "Wild Child", image: "movies/movie3.jpg" },
    { title: "Just My Luck", image: "movies/movie4.jpg" },
    { title: "True Beauty", image: "movies/movie5.jpg" },
    { title: "Spider-Man: No Way Home", image: "movies/movie6.jpg" }
];

const movieCarousel = document.getElementById("movieCarousel");
const movieNextBtn = document.getElementById("movieNextBtn");
const moviePrevBtn = document.getElementById("moviePrevBtn");

let currentMovie = 0;

function updateMovieCarousel() {
    if (!movieCarousel.dataset.ready) {
        movieCarousel.innerHTML = movies.map((movie, index) => `
            <button class="movie-card" data-index="${index}">
                <img src="${movie.image}" alt="${movie.title}">
            </button>
        `).join("");

        movieCarousel.dataset.ready = "true";

        movieCarousel.querySelectorAll(".movie-card").forEach(card => {
            card.addEventListener("click", () => {
                const selected = Number(card.dataset.index);
                changeMovie(selected - currentMovie);
            });
        });
    }

    const cards = movieCarousel.querySelectorAll(".movie-card");

    cards.forEach((card, index) => {
        let offset = (index - currentMovie + movies.length) % movies.length;

        if (offset > movies.length / 2) {
            offset -= movies.length;
        }

        const angle = offset * 90;
        const radians = angle * Math.PI / 180;

        const x = Math.sin(radians) * 230;
        const z = Math.cos(radians) * 180;
        const scale = offset === 0 ? 1.1 : 0.75;
        const opacity = offset === 0 ? 1 : 0.7;

        card.style.transform =
            `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) scale(${scale})`;

        card.style.opacity = opacity;
        card.style.zIndex = Math.round(z + 200);
    });
}

function changeMovie(direction) {
    currentMovie = (currentMovie + direction + movies.length) % movies.length;
    updateMovieCarousel();
}

movieNextBtn.addEventListener("click", () => changeMovie(1));
moviePrevBtn.addEventListener("click", () => changeMovie(-1));

updateMovieCarousel();

function updateMovieCarousel() {
    if (!movieCarousel.dataset.ready) {
        movieCarousel.innerHTML = movies.map((movie, index) => `
            <button class="movie-card" data-index="${index}">
                <img src="${movie.image}" alt="${movie.title}">
                <h3>${movie.title}</h3>
            </button>
        `).join("");

        movieCarousel.dataset.ready = "true";

        movieCarousel.querySelectorAll(".movie-card").forEach(card => {
            card.addEventListener("click", () => {
                const selected = Number(card.dataset.index);
                changeMovie(selected - currentMovie);
            });
        });
    }

    const cards = movieCarousel.querySelectorAll(".movie-card");

    cards.forEach((card, index) => {
        let offset = (index - currentMovie + movies.length) % movies.length;

        if (offset > movies.length / 2) {
            offset -= movies.length;
        }

        const angle = offset * (360 / movies.length);
        const radians = angle * Math.PI / 180;

        const x = Math.sin(radians) * 250;
        const z = Math.cos(radians) * 170;

        const scale = offset === 0 ? 1.1 : 0.75;
        const opacity = offset === 0 ? 1 : 0.75;

        card.style.transform =
            `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) scale(${scale})`;

        card.style.opacity = opacity;
        card.style.zIndex = Math.round(z + 200);
    });

const interestSlider = document.getElementById("interestSlider");
const interestNext = document.getElementById("interestNext");
const interestPrev = document.getElementById("interestPrev");
const interestPage = document.getElementById("interestPage");

let currentInterest = 0;

function updateInterestSlider() {
    interestSlider.style.transform = `translateX(-${currentInterest * 100}%)`;
    interestPage.textContent = currentInterest === 0 ? "01 / 02" : "02 / 02";
}

interestNext.addEventListener("click", () => {
    currentInterest = 1;
    updateInterestSlider();
});

interestPrev.addEventListener("click", () => {
    currentInterest = 0;
    updateInterestSlider();
});


const gallerySlider = document.getElementById("gallerySlider");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");
const galleryPage = document.getElementById("galleryPage");

let currentGallery = 0;

const gallerySlides = document.querySelectorAll(".gallery-slide");
const totalGallery = gallerySlides.length;

function updateGallery() {
    gallerySlides.forEach((slide, index) => {
        slide.hidden = index !== currentGallery;
    });

    galleryPage.textContent =
        `0${currentGallery + 1} / 0${totalGallery}`;
}

galleryNext.addEventListener("click", () => {
    currentGallery = (currentGallery + 1) % totalGallery;
    updateGallery();
});

galleryPrev.addEventListener("click", () => {
    currentGallery = (currentGallery - 1 + totalGallery) % totalGallery;
    updateGallery();
});

updateGallery();

const artworkCards = document.querySelectorAll(".artwork-card");
const artworkModal = document.getElementById("artworkModal");
const artworkModalImage = document.getElementById("artworkModalImage");
const closeArtwork = document.getElementById("closeArtwork");

artworkCards.forEach(card => {
    card.addEventListener("click", () => {
        artworkModalImage.src = card.dataset.image;
        artworkModal.classList.add("show");
    });
});

closeArtwork.addEventListener("click", () => {
    artworkModal.classList.remove("show");
    artworkModalImage.src = "";
});

artworkModal.addEventListener("click", (event) => {
    if (event.target === artworkModal) {
        artworkModal.classList.remove("show");
        artworkModalImage.src = "";
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        artworkModal.classList.remove("show");
        artworkModalImage.src = "";
    }
});
}

