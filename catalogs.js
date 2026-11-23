// Catalogs definition for Nuvio Indian Hindi Movies and Shows

const GENRE_MAP = {
  Action: 28,
  Adventure: 12,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Family: 10751,
  Fantasy: 14,
  History: 36,
  Horror: 27,
  Music: 10402,
  Mystery: 9648,
  Romance: 10749,
  SciFi: 878,
  Thriller: 53,
  War: 10752
};

const TV_GENRE_MAP = {
  ActionAdventure: 10759,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Family: 10751,
  Kids: 10762,
  Mystery: 9648,
  Reality: 10764,
  SciFiFantasy: 10765,
  WarPolitics: 10768
};

const MOVIE_GENRES = [
  "Action", "Comedy", "Crime", "Drama", "Horror", "Mystery", "Romance", "Thriller"
];

const SERIES_GENRES = [
  "ActionAdventure", "Comedy", "Crime", "Drama", "Mystery"
];

// All catalogs configured with exact TMDB parameters
const CATALOGS = [
  // ==================== MOVIES ====================
  {
    type: "movie",
    id: "hindi_trending_movies",
    name: "🔥 Bollywood Trending",
    description: "Trending Indian Hindi movies today",
    genres: MOVIE_GENRES,
    query: {
      with_original_language: "hi",
      region: "IN",
      sort_by: "popularity.desc",
      "vote_count.gte": 10
    }
  },
  {
    type: "movie",
    id: "hindi_latest_releases",
    name: "🆕 Latest Theatrical & OTT Releases",
    description: "Recently released Hindi movies",
    genres: MOVIE_GENRES,
    query: {
      with_original_language: "hi",
      region: "IN",
      sort_by: "primary_release_date.desc",
      "primary_release_date.lte": new Date().toISOString().split("T")[0],
      "primary_release_date.gte": "2023-01-01",
      "vote_count.gte": 5
    }
  },
  {
    type: "movie",
    id: "hindi_top_rated_movies",
    name: "⭐ Bollywood Top Rated & Classics",
    description: "Highest rated Hindi cinema of all time (3 Idiots, DDLJ, Dangal, etc.)",
    genres: MOVIE_GENRES,
    query: {
      with_original_language: "hi",
      sort_by: "vote_average.desc",
      "vote_count.gte": 120
    }
  },
  {
    type: "movie",
    id: "hindi_dubbed_hits",
    name: "💥 South Hindi Dubbed Blockbusters",
    description: "Massive South Indian blockbusters popular in Hindi (RRR, Pushpa, KGF, Salaar, Kalki 2898 AD)",
    genres: MOVIE_GENRES,
    query: {
      with_origin_country: "IN",
      without_original_language: "hi",
      sort_by: "popularity.desc",
      "vote_count.gte": 40
    }
  },
  {
    type: "movie",
    id: "hindi_comedy_movies",
    name: "😂 Bollywood Comedy Club",
    description: "Iconic Hindi comedies (Hera Pheri, Dhamaal, Welcome, Chup Chup Ke, Golmaal)",
    query: {
      with_original_language: "hi",
      with_genres: "35",
      sort_by: "popularity.desc",
      "vote_count.gte": 25
    }
  },
  {
    type: "movie",
    id: "hindi_action_thrillers",
    name: "💣 Hindi Action & Thrillers",
    description: "High-octane Bollywood action spectacles and thrillers",
    query: {
      with_original_language: "hi",
      with_genres: "28|53",
      sort_by: "popularity.desc",
      "vote_count.gte": 20
    }
  },
  {
    type: "movie",
    id: "hindi_romance_movies",
    name: "💖 Bollywood Romance & Melodies",
    description: "Romantic musical blockbusters and love stories",
    query: {
      with_original_language: "hi",
      with_genres: "10749",
      sort_by: "popularity.desc",
      "vote_count.gte": 20
    }
  },
  {
    type: "movie",
    id: "hindi_crime_movies",
    name: "🕵️ Crime, Mystery & Suspense",
    description: "Intense Hindi crime dramas, murder mysteries, and underworld sagas",
    query: {
      with_original_language: "hi",
      with_genres: "80|9648",
      sort_by: "popularity.desc",
      "vote_count.gte": 20
    }
  },
  {
    type: "movie",
    id: "hindi_horror_movies",
    name: "👻 Hindi Horror & Supernatural",
    description: "Bollywood horror-comedies and chilling supernatural thrillers (Stree, Munjya, Tumbbad)",
    query: {
      with_original_language: "hi",
      with_genres: "27",
      sort_by: "popularity.desc",
      "vote_count.gte": 10
    }
  },
  {
    type: "movie",
    id: "hindi_netflix_movies",
    name: "🔴 Netflix India Movies",
    description: "Popular Hindi films streaming on Netflix India",
    query: {
      with_original_language: "hi",
      with_watch_providers: "8",
      watch_region: "IN",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "movie",
    id: "hindi_prime_movies",
    name: "🔵 Prime Video Hindi Movies",
    description: "Popular Hindi films streaming on Amazon Prime Video India",
    query: {
      with_original_language: "hi",
      with_watch_providers: "119",
      watch_region: "IN",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "movie",
    id: "hindi_hotstar_movies",
    name: "🟡 Disney+ Hotstar Hindi Movies",
    description: "Blockbusters and premieres on Disney+ Hotstar India",
    query: {
      with_original_language: "hi",
      with_watch_providers: "122",
      watch_region: "IN",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "movie",
    id: "hindi_desi_ott_movies",
    name: "🟢 JioCinema, Sony LIV & Zee5",
    description: "Movies streaming on Indian homegrown OTT platforms",
    query: {
      with_original_language: "hi",
      with_watch_providers: "220|237|232",
      watch_region: "IN",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "movie",
    id: "hindi_srk_movies",
    name: "👑 Shah Rukh Khan Collection",
    description: "The King of Bollywood: Jawan, Pathaan, DDLJ, Swades, Chak De India",
    query: {
      with_cast: "35742",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "movie",
    id: "hindi_salman_movies",
    name: "🦁 Salman Khan Collection",
    description: "Bhaijaan of Bollywood: Bajrangi Bhaijaan, Sultan, Tiger series",
    query: {
      with_cast: "42802",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "movie",
    id: "hindi_aamir_movies",
    name: "🎯 Aamir Khan Collection",
    description: "The Perfectionist: Dangal, 3 Idiots, PK, Lagaan, Taare Zameen Par",
    query: {
      with_cast: "52763",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "movie",
    id: "hindi_akshay_movies",
    name: "⚡ Akshay Kumar Collection",
    description: "Khiladi Kumar: Hera Pheri, Bhool Bhulaiyaa, Baby, Special 26",
    query: {
      with_cast: "35070",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "movie",
    id: "hindi_90s_movies",
    name: "📼 90s Golden Era Bollywood",
    description: "Nostalgic 90s hits from 1990 to 1999",
    query: {
      with_original_language: "hi",
      "primary_release_date.gte": "1990-01-01",
      "primary_release_date.lte": "1999-12-31",
      sort_by: "popularity.desc",
      "vote_count.gte": 15
    }
  },
  {
    type: "movie",
    id: "hindi_2000s_movies",
    name: "✨ 2000s Bollywood Era",
    description: "Beloved cinema from 2000 to 2009",
    query: {
      with_original_language: "hi",
      "primary_release_date.gte": "2000-01-01",
      "primary_release_date.lte": "2009-12-31",
      sort_by: "popularity.desc",
      "vote_count.gte": 25
    }
  },
  {
    type: "movie",
    id: "hindi_2010s_movies",
    name: "🚀 2010s Modern Blockbusters",
    description: "Top Hindi cinema from 2010 to 2019",
    query: {
      with_original_language: "hi",
      "primary_release_date.gte": "2010-01-01",
      "primary_release_date.lte": "2019-12-31",
      sort_by: "popularity.desc",
      "vote_count.gte": 30
    }
  },

  // ==================== TV SERIES & WEB SHOWS ====================
  {
    type: "series",
    id: "hindi_trending_series",
    name: "🔥 Hindi Web Series Trending",
    description: "Most popular Hindi web series right now",
    genres: SERIES_GENRES,
    query: {
      with_original_language: "hi",
      sort_by: "popularity.desc",
      "vote_count.gte": 5
    }
  },
  {
    type: "series",
    id: "hindi_top_rated_series",
    name: "⭐ Top Rated Indian Web Series",
    description: "All-time critically acclaimed Indian web series (Mirzapur, Panchayat, Scam 1992, Sacred Games)",
    genres: SERIES_GENRES,
    query: {
      with_original_language: "hi",
      sort_by: "vote_average.desc",
      "vote_count.gte": 25
    }
  },
  {
    type: "series",
    id: "hindi_crime_series",
    name: "🚨 Crime, Thriller & Dark Dramas",
    description: "Gritty Indian underworld and police procedurals (Mirzapur, Delhi Crime, Kohrra, Asur, Farzi)",
    query: {
      with_original_language: "hi",
      with_genres: "80|9648",
      sort_by: "popularity.desc",
      "vote_count.gte": 8
    }
  },
  {
    type: "series",
    id: "hindi_comedy_series",
    name: "🎭 Hindi Comedy & Feel-Good Series",
    description: "Heartwarming slice-of-life and comedy series (Panchayat, Gullak, Kota Factory, Pitchers)",
    query: {
      with_original_language: "hi",
      with_genres: "35|18",
      sort_by: "popularity.desc",
      "vote_count.gte": 8
    }
  },
  {
    type: "series",
    id: "hindi_netflix_series",
    name: "🔴 Netflix India Originals",
    description: "Netflix India original web series and dramas",
    query: {
      with_original_language: "hi",
      with_watch_providers: "8",
      watch_region: "IN",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "series",
    id: "hindi_prime_series",
    name: "🔵 Prime Video India Originals",
    description: "Amazon Prime Video India hit originals (Mirzapur, Family Man, Farzi, Paatal Lok)",
    query: {
      with_original_language: "hi",
      with_watch_providers: "119",
      watch_region: "IN",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "series",
    id: "hindi_hotstar_series",
    name: "🟡 Disney+ Hotstar Specials",
    description: "Hotstar Specials (Special Ops, Aarya, The Night Manager, Criminal Justice)",
    query: {
      with_original_language: "hi",
      with_watch_providers: "122",
      watch_region: "IN",
      sort_by: "popularity.desc"
    }
  },
  {
    type: "series",
    id: "hindi_sonyliv_zee5_series",
    name: "📺 Sony LIV & Zee5 Originals",
    description: "Award-winning dramas (Scam 1992, Rocket Boys, Gullak, Maharani)",
    query: {
      with_original_language: "hi",
      with_watch_providers: "237|232",
      watch_region: "IN",
      sort_by: "popularity.desc"
    }
  }
];

module.exports = {
  CATALOGS,
  GENRE_MAP,
  TV_GENRE_MAP,
  MOVIE_GENRES,
  SERIES_GENRES
};
