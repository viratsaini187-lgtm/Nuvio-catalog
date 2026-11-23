const express = require("express");
const cors = require("cors");
const path = require("path");
const { CATALOGS, MOVIE_GENRES, SERIES_GENRES } = require("./catalogs");
const { getCatalogItems, getDetailedMeta } = require("./tmdb");

const app = express();
const PORT = process.env.PORT || 7077;

// Trust proxy for Render / Cloudflare / reverse proxies
app.enable("trust proxy");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ==================== HEALTH & KEEP-ALIVE ====================
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    service: "Nuvio Desi Hindi Catalog Addon"
  });
});

// Render Keep-Alive: prevents free instance from sleeping after 15 mins of inactivity
const RENDER_EXTERNAL_URL = process.env.RENDER_EXTERNAL_URL || process.env.PUBLIC_URL;
if (RENDER_EXTERNAL_URL) {
  const pingUrl = `${RENDER_EXTERNAL_URL.replace(/\/$/, "")}/health`;
  console.log(`📡 Render Keep-Alive active: pinging ${pingUrl} every 10 minutes`);

  setInterval(async () => {
    try {
      const res = await fetch(pingUrl, {
        headers: { "User-Agent": "Render-KeepAlive/1.0" }
      });
      console.log(`[Keep-Alive] Pinged ${pingUrl} - Status: ${res.status}`);
    } catch (err) {
      console.warn(`[Keep-Alive] Ping failed: ${err.message}`);
    }
  }, 10 * 60 * 1000);
}

// ==================== STREMIO / NUVIO MANIFEST ====================
function buildManifest(req) {
  const publicUrl = process.env.RENDER_EXTERNAL_URL || process.env.PUBLIC_URL;
  const host = req.get("host") || `127.0.0.1:${PORT}`;
  const protocol = req.protocol || "http";
  const baseUrl = publicUrl ? publicUrl.replace(/\/$/, "") : `${protocol}://${host}`;

  const manifestCatalogs = CATALOGS.map((c) => {
    const isSeries = c.type === "series" || c.type === "tv";
    const extra = [{ name: "skip" }];

    if (c.genres && c.genres.length > 0) {
      extra.push({
        name: "genre",
        options: c.genres
      });
    }

    return {
      type: isSeries ? "series" : "movie",
      id: c.id,
      name: c.name,
      extra: extra
    };
  });

  // Add search catalogs
  manifestCatalogs.push({
    type: "movie",
    id: "hindi_movie_search",
    name: "🔍 Search Hindi Movies",
    extra: [{ name: "search", isRequired: true }]
  });

  manifestCatalogs.push({
    type: "series",
    id: "hindi_series_search",
    name: "🔍 Search Hindi Shows",
    extra: [{ name: "search", isRequired: true }]
  });

  return {
    id: "org.nuvio.indian.hindi.catalogs",
    version: "1.0.0",
    name: "🇮🇳 Nuvio Desi Cinema & Shows",
    description: "Curated Indian Hindi Movies, Top Hindi Web Series, Bollywood Classics, OTT Streaming, and South Hindi Dubbed Blockbusters.",
    logo: `${baseUrl}/icon.png`,
    background: `${baseUrl}/background.jpg`,
    resources: ["catalog", "meta"],
    types: ["movie", "series"],
    catalogs: manifestCatalogs,
    idPrefixes: ["tmdb:", "tt"]
  };
}

app.get("/manifest.json", (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "max-age=86400, public");
  res.json(buildManifest(req));
});

// ==================== CATALOG HANDLER ====================
function parseExtra(extraStr) {
  const options = { skip: 0 };
  if (!extraStr) return options;

  // Formats: "skip=20", "genre=Action", "genre=Action&skip=20"
  const params = new URLSearchParams(extraStr);
  if (params.has("skip")) {
    const skipNum = parseInt(params.get("skip"), 10);
    if (!isNaN(skipNum)) options.skip = skipNum;
  }
  if (params.has("genre")) {
    options.genre = params.get("genre");
  }
  if (params.has("search")) {
    options.search = params.get("search");
  }
  return options;
}

app.get("/catalog/:type/:id.json", handleCatalog);
app.get("/catalog/:type/:id/:extra.json", handleCatalog);

async function handleCatalog(req, res) {
  const { type, id, extra } = req.params;
  const options = parseExtra(extra);

  // If query parameters exist in URL (e.g. ?skip=20&genre=Action)
  if (req.query.skip) options.skip = parseInt(req.query.skip, 10) || 0;
  if (req.query.genre) options.genre = req.query.genre;
  if (req.query.search) options.search = req.query.search;

  try {
    let catalogDef = CATALOGS.find((c) => c.id === id);

    // Search catalogs handler
    if (!catalogDef) {
      if (id === "hindi_movie_search" || id === "hindi_series_search") {
        catalogDef = {
          type: id === "hindi_series_search" ? "series" : "movie",
          id: id,
          query: { with_original_language: "hi" }
        };
      } else {
        return res.status(404).json({ metas: [] });
      }
    }

    const metas = await getCatalogItems(catalogDef, options);

    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "max-age=1800, public");
    res.json({ metas });
  } catch (err) {
    console.error(`Error handling catalog ${id}:`, err.message);
    res.status(500).json({ metas: [], error: err.message });
  }
}

// ==================== META HANDLER ====================
app.get("/meta/:type/:id.json", async (req, res) => {
  const { type, id } = req.params;
  try {
    const meta = await getDetailedMeta(type, id);
    if (!meta) {
      return res.status(404).json({ meta: null });
    }
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "max-age=86400, public");
    res.json({ meta });
  } catch (err) {
    console.error(`Error handling meta ${id}:`, err.message);
    res.status(500).json({ meta: null, error: err.message });
  }
});

// ==================== WEB API & INTEGRATION ====================
app.get("/api/catalogs", (req, res) => {
  res.json({
    catalogs: CATALOGS.map((c) => ({
      id: c.id,
      name: c.name,
      type: c.type,
      description: c.description
    }))
  });
});

app.get("/api/preview/:id", async (req, res) => {
  const catalogDef = CATALOGS.find((c) => c.id === req.params.id);
  if (!catalogDef) return res.status(404).json({ error: "Catalog not found" });

  try {
    const metas = await getCatalogItems(catalogDef, { skip: 0 });
    res.json({ metas: metas.slice(0, 12) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/install-nuvio", (req, res) => {
  try {
    const sync = require("./sync_to_nuvio");
    const result = sync.applySync();
    res.json({ success: true, message: result.message, details: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`=======================================================`);
  console.log(`🎬 Nuvio Indian Hindi Catalog Addon is Running!`);
  console.log(`🌐 Addon Manifest URL: http://127.0.0.1:${PORT}/manifest.json`);
  console.log(`📊 Web Dashboard:     http://127.0.0.1:${PORT}/`);
  console.log(`🇮🇳 Total Catalogs:    ${CATALOGS.length} curated categories`);
  console.log(`=======================================================`);
});
