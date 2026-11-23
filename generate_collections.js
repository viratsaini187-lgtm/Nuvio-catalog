// Generator for native Nuvio Collections JSON
const fs = require("fs");
const path = require("path");

function createTmdbSource({
  mediaType = "MOVIE",
  title = "TMDB Discover",
  sortBy = "popularity.desc",
  withOriginalLanguage = "hi",
  withOriginCountry = "IN",
  withoutOriginalLanguage = null,
  withGenres = null,
  withoutGenres = null,
  releaseDateGte = null,
  releaseDateLte = null,
  voteAverageGte = null,
  voteCountGte = null,
  withWatchProviders = null,
  withCompanies = null,
  withNetworks = null,
  withKeywords = null,
  year = null,
  tmdbId = null,
  tmdbSourceType = "DISCOVER"
}) {
  return {
    type: null,
    genre: null,
    title: title,
    sortBy: sortBy,
    tmdbId: tmdbId,
    addonId: null,
    filters: {
      withGenres: withGenres,
      withoutGenres: withoutGenres,
      releaseDateGte: releaseDateGte,
      releaseDateLte: releaseDateLte,
      voteAverageGte: voteAverageGte,
      voteAverageLte: null,
      voteCountGte: voteCountGte,
      withOriginalLanguage: withOriginalLanguage,
      withOriginCountry: withOriginCountry,
      withKeywords: withKeywords,
      withoutKeywords: null,
      withCompanies: withCompanies,
      withoutCompanies: null,
      withNetworks: withNetworks,
      year: year,
      watchRegion: "IN",
      withWatchProviders: withWatchProviders,
      withoutWatchProviders: null
    },
    sortHow: null,
    provider: "tmdb",
    catalogId: null,
    mediaType: mediaType,
    traktListId: null,
    tmdbSourceType: tmdbSourceType
  };
}

function createAddonSource({
  mediaType = "movie",
  addonId = "org.nuvio.indian.hindi.catalogs",
  catalogId = "hindi_trending_movies",
  genre = null
}) {
  return {
    type: mediaType,
    genre: genre,
    title: null,
    sortBy: null,
    tmdbId: null,
    addonId: addonId,
    filters: null,
    sortHow: null,
    provider: "addon",
    catalogId: catalogId,
    mediaType: null,
    traktListId: null,
    tmdbSourceType: null
  };
}

const collections = [
  // 1. Bollywood & Hindi Cinema Hub
  {
    id: "collection_bollywood_cinema",
    title: "🇮🇳 Bollywood Cinema Hub",
    pinToTop: true,
    viewMode: "TABBED_GRID",
    showAllTab: true,
    backdropImageUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1600&auto=format&fit=crop",
    folders: [
      {
        id: "folder_bolly_trending",
        title: "🔥 Trending Movies",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🔥",
        coverImageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Trending Hindi Movies",
            sortBy: "popularity.desc",
            withOriginalLanguage: "hi",
            voteCountGte: 10
          }),
          createAddonSource({
            mediaType: "movie",
            catalogId: "hindi_trending_movies"
          })
        ],
        catalogSources: [
          {
            type: "movie",
            genre: null,
            addonId: "org.nuvio.indian.hindi.catalogs",
            catalogId: "hindi_trending_movies"
          }
        ]
      },
      {
        id: "folder_bolly_latest",
        title: "🆕 Latest Theatrical Releases",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🎬",
        coverImageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Latest Hindi Releases",
            sortBy: "primary_release_date.desc",
            withOriginalLanguage: "hi",
            releaseDateLte: "2026-11-23",
            releaseDateGte: "2023-01-01",
            voteCountGte: 5
          }),
          createAddonSource({
            mediaType: "movie",
            catalogId: "hindi_latest_releases"
          })
        ],
        catalogSources: [
          {
            type: "movie",
            genre: null,
            addonId: "org.nuvio.indian.hindi.catalogs",
            catalogId: "hindi_latest_releases"
          }
        ]
      },
      {
        id: "folder_bolly_top_rated",
        title: "⭐ All-Time Classics & Top Rated",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "⭐",
        coverImageUrl: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Top Rated Hindi Classics",
            sortBy: "vote_average.desc",
            withOriginalLanguage: "hi",
            voteAverageGte: 7.5,
            voteCountGte: 100
          }),
          createAddonSource({
            mediaType: "movie",
            catalogId: "hindi_top_rated_movies"
          })
        ],
        catalogSources: [
          {
            type: "movie",
            genre: null,
            addonId: "org.nuvio.indian.hindi.catalogs",
            catalogId: "hindi_top_rated_movies"
          }
        ]
      },
      {
        id: "folder_bolly_south_dubbed",
        title: "💥 South Hindi Dubbed Hits",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "💥",
        coverImageUrl: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "South Indian Blockbusters in Hindi",
            sortBy: "popularity.desc",
            withOriginCountry: "IN",
            withoutOriginalLanguage: "hi",
            voteCountGte: 40
          }),
          createAddonSource({
            mediaType: "movie",
            catalogId: "hindi_dubbed_hits"
          })
        ],
        catalogSources: [
          {
            type: "movie",
            genre: null,
            addonId: "org.nuvio.indian.hindi.catalogs",
            catalogId: "hindi_dubbed_hits"
          }
        ]
      }
    ]
  },

  // 2. Desi Web Series & Originals
  {
    id: "collection_desi_series",
    title: "📺 Desi Web Series & Shows",
    pinToTop: true,
    viewMode: "TABBED_GRID",
    showAllTab: true,
    backdropImageUrl: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=1600&auto=format&fit=crop",
    folders: [
      {
        id: "folder_series_trending",
        title: "🔥 Trending Web Series",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🔥",
        coverImageUrl: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "TV",
            title: "Trending Hindi Web Series",
            sortBy: "popularity.desc",
            withOriginalLanguage: "hi",
            voteCountGte: 5
          }),
          createAddonSource({
            mediaType: "series",
            catalogId: "hindi_trending_series"
          })
        ],
        catalogSources: [
          {
            type: "series",
            genre: null,
            addonId: "org.nuvio.indian.hindi.catalogs",
            catalogId: "hindi_trending_series"
          }
        ]
      },
      {
        id: "folder_series_top_rated",
        title: "⭐ Top Rated Indian Shows",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "⭐",
        coverImageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "TV",
            title: "Top Rated Hindi Series",
            sortBy: "vote_average.desc",
            withOriginalLanguage: "hi",
            voteAverageGte: 7.5,
            voteCountGte: 20
          }),
          createAddonSource({
            mediaType: "series",
            catalogId: "hindi_top_rated_series"
          })
        ],
        catalogSources: [
          {
            type: "series",
            genre: null,
            addonId: "org.nuvio.indian.hindi.catalogs",
            catalogId: "hindi_top_rated_series"
          }
        ]
      },
      {
        id: "folder_series_crime",
        title: "🚨 Crime, Mystery & Underworld",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🚨",
        coverImageUrl: "https://images.unsplash.com/photo-1453873531674-215110116639?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "TV",
            title: "Hindi Crime Web Series",
            sortBy: "popularity.desc",
            withOriginalLanguage: "hi",
            withGenres: "80",
            voteCountGte: 8
          }),
          createAddonSource({
            mediaType: "series",
            catalogId: "hindi_crime_series"
          })
        ],
        catalogSources: [
          {
            type: "series",
            genre: null,
            addonId: "org.nuvio.indian.hindi.catalogs",
            catalogId: "hindi_crime_series"
          }
        ]
      },
      {
        id: "folder_series_comedy",
        title: "🎭 Comedy & Slice-of-Life",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🎭",
        coverImageUrl: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "TV",
            title: "Hindi Comedy Series",
            sortBy: "popularity.desc",
            withOriginalLanguage: "hi",
            withGenres: "35|18",
            voteCountGte: 8
          }),
          createAddonSource({
            mediaType: "series",
            catalogId: "hindi_comedy_series"
          })
        ],
        catalogSources: [
          {
            type: "series",
            genre: null,
            addonId: "org.nuvio.indian.hindi.catalogs",
            catalogId: "hindi_comedy_series"
          }
        ]
      }
    ]
  },

  // 3. Indian OTT Streaming Platforms
  {
    id: "collection_indian_ott",
    title: "📱 Indian OTT Platforms",
    pinToTop: false,
    viewMode: "TABBED_GRID",
    showAllTab: true,
    backdropImageUrl: "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?q=80&w=1600&auto=format&fit=crop",
    folders: [
      {
        id: "folder_ott_netflix",
        title: "🔴 Netflix India",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🔴",
        coverImageUrl: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Netflix Hindi Movies",
            withOriginalLanguage: "hi",
            withWatchProviders: "8",
            sortBy: "popularity.desc"
          }),
          createTmdbSource({
            mediaType: "TV",
            title: "Netflix Hindi Series",
            withOriginalLanguage: "hi",
            withWatchProviders: "8",
            sortBy: "popularity.desc"
          })
        ]
      },
      {
        id: "folder_ott_prime",
        title: "🔵 Amazon Prime Video",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🔵",
        coverImageUrl: "https://images.unsplash.com/photo-1512070679279-8988d32161be?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Prime Video Hindi Movies",
            withOriginalLanguage: "hi",
            withWatchProviders: "119",
            sortBy: "popularity.desc"
          }),
          createTmdbSource({
            mediaType: "TV",
            title: "Prime Video Hindi Series",
            withOriginalLanguage: "hi",
            withWatchProviders: "119",
            sortBy: "popularity.desc"
          })
        ]
      },
      {
        id: "folder_ott_hotstar",
        title: "🟡 Disney+ Hotstar",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🟡",
        coverImageUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Hotstar Hindi Movies",
            withOriginalLanguage: "hi",
            withWatchProviders: "122",
            sortBy: "popularity.desc"
          }),
          createTmdbSource({
            mediaType: "TV",
            title: "Hotstar Hindi Shows",
            withOriginalLanguage: "hi",
            withWatchProviders: "122",
            sortBy: "popularity.desc"
          })
        ]
      },
      {
        id: "folder_ott_desi",
        title: "🟢 JioCinema, Sony LIV & Zee5",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🟢",
        coverImageUrl: "https://images.unsplash.com/photo-1461151304267-38535e780c79?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "JioCinema / Sony LIV / Zee5 Movies",
            withOriginalLanguage: "hi",
            withWatchProviders: "220|237|232",
            sortBy: "popularity.desc"
          }),
          createTmdbSource({
            mediaType: "TV",
            title: "JioCinema / Sony LIV / Zee5 Series",
            withOriginalLanguage: "hi",
            withWatchProviders: "220|237|232",
            sortBy: "popularity.desc"
          })
        ]
      }
    ]
  },

  // 4. Bollywood By Genre
  {
    id: "collection_bolly_genres",
    title: "🎭 Bollywood By Genre",
    pinToTop: false,
    viewMode: "TABBED_GRID",
    showAllTab: true,
    backdropImageUrl: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1600&auto=format&fit=crop",
    folders: [
      {
        id: "folder_genre_comedy",
        title: "😂 Comedy Club",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "😂",
        coverImageUrl: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Bollywood Comedy Classics",
            withOriginalLanguage: "hi",
            withGenres: "35",
            voteCountGte: 25,
            sortBy: "popularity.desc"
          })
        ]
      },
      {
        id: "folder_genre_action",
        title: "💣 Action & Thrillers",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "💣",
        coverImageUrl: "https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Bollywood Action & Thrillers",
            withOriginalLanguage: "hi",
            withGenres: "28|53",
            voteCountGte: 20,
            sortBy: "popularity.desc"
          })
        ]
      },
      {
        id: "folder_genre_romance",
        title: "💖 Romance & Melodies",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "💖",
        coverImageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Bollywood Romance & Musicals",
            withOriginalLanguage: "hi",
            withGenres: "10749",
            voteCountGte: 20,
            sortBy: "popularity.desc"
          })
        ]
      },
      {
        id: "folder_genre_crime",
        title: "🕵️ Crime & Mystery",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🕵️",
        coverImageUrl: "https://images.unsplash.com/photo-1453873531674-215110116639?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Hindi Crime & Suspense",
            withOriginalLanguage: "hi",
            withGenres: "80|9648",
            voteCountGte: 20,
            sortBy: "popularity.desc"
          })
        ]
      },
      {
        id: "folder_genre_horror",
        title: "👻 Horror & Supernatural",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "👻",
        coverImageUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "Hindi Horror & Supernatural",
            withOriginalLanguage: "hi",
            withGenres: "27",
            voteCountGte: 10,
            sortBy: "popularity.desc"
          })
        ]
      }
    ]
  },

  // 5. Superstars of Bollywood
  {
    id: "collection_bolly_superstars",
    title: "👑 Bollywood Superstars",
    pinToTop: false,
    viewMode: "TABBED_GRID",
    showAllTab: true,
    backdropImageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop",
    folders: [
      {
        id: "folder_star_srk",
        title: "👑 Shah Rukh Khan",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "👑",
        coverImageUrl: "https://image.tmdb.org/t/p/w780/7eHk78r7eO7JqC421pQ6Y37yX8H.jpg",
        sources: [
          createAddonSource({
            mediaType: "movie",
            catalogId: "hindi_srk_movies"
          })
        ]
      },
      {
        id: "folder_star_salman",
        title: "🦁 Salman Khan",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🦁",
        coverImageUrl: "https://image.tmdb.org/t/p/w780/kC2Z8uC3eD5mU1wW90O3u7A1E6Q.jpg",
        sources: [
          createAddonSource({
            mediaType: "movie",
            catalogId: "hindi_salman_movies"
          })
        ]
      },
      {
        id: "folder_star_aamir",
        title: "🎯 Aamir Khan",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🎯",
        coverImageUrl: "https://image.tmdb.org/t/p/w780/9Kz7Z8nC2U4Q5A7X3e1E7wA2P6Q.jpg",
        sources: [
          createAddonSource({
            mediaType: "movie",
            catalogId: "hindi_aamir_movies"
          })
        ]
      },
      {
        id: "folder_star_akshay",
        title: "⚡ Akshay Kumar",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "⚡",
        coverImageUrl: "https://image.tmdb.org/t/p/w780/qV8k78yA3C1Q4O7X6wA9E2P1Q8H.jpg",
        sources: [
          createAddonSource({
            mediaType: "movie",
            catalogId: "hindi_akshay_movies"
          })
        ]
      }
    ]
  },

  // 6. Decades of Indian Cinema
  {
    id: "collection_bolly_decades",
    title: "⏳ Decades of Indian Cinema",
    pinToTop: false,
    viewMode: "TABBED_GRID",
    showAllTab: true,
    backdropImageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1600&auto=format&fit=crop",
    folders: [
      {
        id: "folder_decade_90s",
        title: "📼 1990s Golden Era",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "📼",
        coverImageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "90s Bollywood Hits",
            withOriginalLanguage: "hi",
            releaseDateGte: "1990-01-01",
            releaseDateLte: "1999-12-31",
            voteCountGte: 15,
            sortBy: "popularity.desc"
          })
        ]
      },
      {
        id: "folder_decade_2000s",
        title: "✨ 2000s Bollywood Era",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "✨",
        coverImageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "2000s Bollywood Hits",
            withOriginalLanguage: "hi",
            releaseDateGte: "2000-01-01",
            releaseDateLte: "2009-12-31",
            voteCountGte: 25,
            sortBy: "popularity.desc"
          })
        ]
      },
      {
        id: "folder_decade_2010s",
        title: "🚀 2010s Blockbusters",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🚀",
        coverImageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "2010s Bollywood Hits",
            withOriginalLanguage: "hi",
            releaseDateGte: "2010-01-01",
            releaseDateLte: "2019-12-31",
            voteCountGte: 30,
            sortBy: "popularity.desc"
          })
        ]
      },
      {
        id: "folder_decade_2020s",
        title: "🌟 2020s Modern Cinema",
        hideTitle: false,
        tileShape: "LANDSCAPE",
        coverEmoji: "🌟",
        coverImageUrl: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=800&auto=format&fit=crop",
        sources: [
          createTmdbSource({
            mediaType: "MOVIE",
            title: "2020s Bollywood Hits",
            withOriginalLanguage: "hi",
            releaseDateGte: "2020-01-01",
            voteCountGte: 20,
            sortBy: "popularity.desc"
          })
        ]
      }
    ]
  }
];

const outputPath = path.join(__dirname, "nuvio_hindi_collections.json");
fs.writeFileSync(outputPath, JSON.stringify(collections, null, 2), "utf8");
console.log(`Generated ${collections.length} collections with ${collections.reduce((sum, c) => sum + c.folders.length, 0)} total folders into ${outputPath}`);

module.exports = { collections };
