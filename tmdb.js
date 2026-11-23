// TMDB API Client with in-memory caching and formatting for Nuvio/Stremio

const TMDB_API_KEY = process.env.TMDB_API_KEY || "8a5045b3c3f30dc69fd10f2083513137";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_W500 = "https://image.tmdb.org/t/p/w500";
const IMAGE_BASE_ORIGINAL = "https://image.tmdb.org/t/p/original";

// Simple in-memory cache with 30-minute TTL
const cache = new Map();
const CACHE_TTL_MS = 30 * 60 * 1000;

function getCached(key) {
  const item = cache.get(key);
  if (!item) return null;
  if (Date.now() > item.expires) {
    cache.delete(key);
    return null;
  }
  return item.data;
}

function setCached(key, data) {
  cache.set(key, {
    data,
    expires: Date.now() + CACHE_TTL_MS
  });
}

// Genre lookup tables
const TMDB_GENRES = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
  10759: "Action & Adventure",
  10762: "Kids",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10766: "Soap",
  10767: "Talk",
  10768: "War & Politics"
};

async function fetchFromTmdb(endpoint, params = {}, retries = 3) {
  const queryParams = new URLSearchParams({
    api_key: TMDB_API_KEY,
    ...params
  });

  const url = `${TMDB_BASE_URL}${endpoint}?${queryParams.toString()}`;
  const cacheKey = url;

  const cached = getCached(cacheKey);
  if (cached) return cached;

  let lastError;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          "User-Agent": "Nuvio-Desi-Catalog/1.0",
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error(`TMDB API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      setCached(cacheKey, data);
      return data;
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        // Wait 500ms before retrying
        await new Promise((r) => setTimeout(r, attempt * 500));
      }
    }
  }

  throw lastError;
}

function formatMetaPreview(item, type) {
  const releaseDate = item.release_date || item.first_air_date || "";
  const year = releaseDate ? parseInt(releaseDate.slice(0, 4), 10) : undefined;
  const genres = (item.genre_ids || [])
    .map((gid) => TMDB_GENRES[gid])
    .filter(Boolean);

  return {
    id: `tmdb:${item.id}`,
    type: type === "tv" || type === "series" ? "series" : "movie",
    name: item.title || item.name || "Untitled",
    poster: item.poster_path ? `${IMAGE_BASE_W500}${item.poster_path}` : null,
    background: item.backdrop_path ? `${IMAGE_BASE_ORIGINAL}${item.backdrop_path}` : null,
    description: item.overview || "",
    releaseInfo: year ? `${year}` : "",
    year: year,
    imdbRating: item.vote_average ? Math.round(item.vote_average * 10) / 10 : undefined,
    genres: genres
  };
}

async function getCatalogItems(catalogDef, options = {}) {
  const { skip = 0, genre, search } = options;
  const isSeries = catalogDef.type === "series" || catalogDef.type === "tv";
  const tmdbType = isSeries ? "tv" : "movie";

  // Handle Search
  if (search) {
    const page = Math.floor(skip / 20) + 1;
    const data = await fetchFromTmdb(`/search/${tmdbType}`, {
      query: search,
      page: page,
      include_adult: false,
      language: "en-US"
    });

    const results = data.results || [];
    return results.map((m) => formatMetaPreview(m, catalogDef.type));
  }

  // Handle Discover with catalog query
  const queryParams = { ...catalogDef.query };

  // Pagination (TMDB returns 20 items per page)
  const page = Math.floor(skip / 20) + 1;
  queryParams.page = page;

  // Genre filter if applied
  if (genre) {
    const { GENRE_MAP, TV_GENRE_MAP } = require("./catalogs");
    const map = isSeries ? TV_GENRE_MAP : GENRE_MAP;
    const gid = map[genre.replace(/[^a-zA-Z]/g, "")];
    if (gid) {
      queryParams.with_genres = gid;
    }
  }

  const data = await fetchFromTmdb(`/discover/${tmdbType}`, queryParams);
  const results = data.results || [];
  return results.map((m) => formatMetaPreview(m, catalogDef.type));
}

async function getDetailedMeta(type, rawId) {
  const isSeries = type === "series" || type === "tv";
  const tmdbType = isSeries ? "tv" : "movie";
  let tmdbId = rawId.replace(/^tmdb:/, "");

  // If it's an IMDb ID, find its TMDB ID first
  if (rawId.startsWith("tt")) {
    const findData = await fetchFromTmdb(`/find/${rawId}`, {
      external_source: "imdb_id"
    });
    const match = isSeries
      ? findData.tv_results?.[0]
      : findData.movie_results?.[0];
    if (!match) return null;
    tmdbId = match.id;
  }

  const data = await fetchFromTmdb(`/${tmdbType}/${tmdbId}`, {
    append_to_response: "credits,videos,external_ids"
  });

  if (!data) return null;

  const releaseDate = data.release_date || data.first_air_date || "";
  const year = releaseDate ? parseInt(releaseDate.slice(0, 4), 10) : undefined;
  const genres = (data.genres || []).map((g) => g.name);

  const cast = (data.credits?.cast || []).slice(0, 8).map((c) => c.name);
  const directors = (data.credits?.crew || [])
    .filter((c) => c.job === "Director")
    .map((c) => c.name);

  // Find trailer if available
  const trailer = (data.videos?.results || []).find(
    (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
  );

  const meta = {
    id: `tmdb:${data.id}`,
    type: isSeries ? "series" : "movie",
    name: data.title || data.name || "Untitled",
    genres: genres,
    poster: data.poster_path ? `${IMAGE_BASE_W500}${data.poster_path}` : null,
    background: data.backdrop_path ? `${IMAGE_BASE_ORIGINAL}${data.backdrop_path}` : null,
    description: data.overview || "",
    releaseInfo: year ? `${year}` : "",
    year: year,
    imdbRating: data.vote_average ? Math.round(data.vote_average * 10) / 10 : undefined,
    runtime: data.runtime ? `${data.runtime} min` : undefined,
    cast: cast,
    director: directors,
    trailers: trailer ? [{ source: trailer.key, type: "Trailer" }] : []
  };

  // If series, populate seasons and episodes
  if (isSeries && data.seasons) {
    const videos = [];
    for (const s of data.seasons) {
      if (s.season_number <= 0) continue; // skip specials
      for (let ep = 1; ep <= s.episode_count; ep++) {
        videos.push({
          id: `tmdb:${data.id}:${s.season_number}:${ep}`,
          title: `Season ${s.season_number} Episode ${ep}`,
          season: s.season_number,
          episode: ep,
          released: s.air_date ? new Date(s.air_date).toISOString() : new Date().toISOString()
        });
      }
    }
    meta.videos = videos;
  }

  return meta;
}

module.exports = {
  fetchFromTmdb,
  getCatalogItems,
  getDetailedMeta,
  formatMetaPreview
};
