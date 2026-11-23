# 🇮🇳 Nuvio Desi Indian Hindi Catalog & Collections Hub

A high-performance **Stremio & Nuvio** catalog addon and native collections generator specially crafted for Indian Hindi movies, web series, and OTT platforms.

---

## 🌟 Features

- **28+ Curated Indian Catalogs** spanning Bollywood, Web Series, OTT Originals, Actors, and Eras.
- **Full Nuvio & Stremio Compatibility**: Standard Stremio Addon Protocol v3 with `tmdb:` and `tt` prefix support.
- **High Performance & Fast Loading**: Built-in 30-minute intelligent in-memory caching and automatic retry logic.
- **Native Nuvio Collections Pack**: Ready-to-import `nuvio_hindi_collections.json` configured with tabbed layouts, high-res posters, landscape banners, and TMDB filters.
- **Modern Web Dashboard**: Accessible at `http://127.0.0.1:7077` with live previews, catalog switching, and 1-click sync.
- **Safe Automatic Sync Tool**: Automatically backs up existing Nuvio configurations (`*.bak`) and adds the addon and collections to Nuvio with 1 click.

---

## 🎬 Included Catalogs (28 Categories)

### 📽️ Bollywood Movies
1. 🔥 **Bollywood Trending Movies** (`hindi_trending_movies`)
2. 🆕 **Latest Theatrical & OTT Releases** (`hindi_latest_releases`)
3. ⭐ **Bollywood All-Time Top Rated & Classics** (`hindi_top_rated_movies`)
4. 💥 **South Indian Hindi Dubbed Blockbusters** (`hindi_dubbed_hits`) - *RRR, Pushpa, KGF, Salaar, Kalki 2898 AD, etc.*
5. 😂 **Bollywood Comedy Club** (`hindi_comedy_movies`) - *Hera Pheri, Dhamaal, Welcome, Golmaal, Chup Chup Ke, etc.*
6. 💣 **Hindi Action & Thrillers** (`hindi_action_thrillers`) - *Pathaan, Jawan, War, Dhoom, Tiger, Singham, etc.*
7. 💖 **Romantic Hits & Melodies** (`hindi_romance_movies`) - *DDLJ, Jab We Met, YJHD, Kal Ho Naa Ho, etc.*
8. 🕵️ **Crime, Mystery & Suspense** (`hindi_crime_movies`) - *Drishyam, Andhadhun, Kahaani, Badla, Talaash, etc.*
9. 👻 **Horror & Supernatural Thrillers** (`hindi_horror_movies`) - *Stree, Munjya, Tumbbad, Bhool Bhulaiyaa, etc.*
10. 🔴 **Netflix India Hindi Movies** (`hindi_netflix_movies`)
11. 🔵 **Amazon Prime Video Hindi Movies** (`hindi_prime_movies`)
12. 🟡 **Disney+ Hotstar Hindi Cinema** (`hindi_hotstar_movies`)
13. 🟢 **JioCinema, Sony LIV & Zee5 Movies** (`hindi_desi_ott_movies`)
14. 👑 **Shah Rukh Khan Collection** (`hindi_srk_movies`)
15. 🦁 **Salman Khan Collection** (`hindi_salman_movies`)
16. 🎯 **Aamir Khan Collection** (`hindi_aamir_movies`)
17. ⚡ **Akshay Kumar Collection** (`hindi_akshay_movies`)
18. 📼 **1990s Golden Era Bollywood** (`hindi_90s_movies`)
19. ✨ **2000s Bollywood Era** (`hindi_2000s_movies`)
20. 🚀 **2010s Modern Hits** (`hindi_2010s_movies`)

### 📺 Indian Web Series & Shows
21. 🔥 **Hindi Web Series Trending** (`hindi_trending_series`)
22. ⭐ **Top Rated Indian Web Series** (`hindi_top_rated_series`) - *Scam 1992, Mirzapur, The Family Man, Panchayat, Sacred Games, etc.*
23. 🚨 **Indian Crime & Dark Underworld Series** (`hindi_crime_series`) - *Delhi Crime, Kohrra, Special Ops, Asur, Farzi, etc.*
24. 🎭 **Hindi Comedy & Slice-of-Life Series** (`hindi_comedy_series`) - *Panchayat, Gullak, Kota Factory, TVF Pitchers, Tripling, etc.*
25. 🔴 **Netflix India Originals** (`hindi_netflix_series`)
26. 🔵 **Prime Video India Originals** (`hindi_prime_series`)
27. 🟡 **Disney+ Hotstar Specials** (`hindi_hotstar_series`)
28. 📺 **Sony LIV & Zee5 Originals** (`hindi_sonyliv_zee5_series`)

---

## 🚀 Quick Start Guide

### 1. Start the Catalog Server
Double-click **`start.bat`** (or run `start_background.vbs` to run quietly in background):
```bash
npm start
```
The server will start on port `7077`:
- **Addon Manifest URL**: `http://127.0.0.1:7077/manifest.json`
- **Web Dashboard**: `http://127.0.0.1:7077/`

### 2. Connect to Nuvio Desktop App

#### Option A: 1-Click Automatic Sync (Recommended)
1. Double click **`sync_nuvio.bat`** (or click **"1-Click Sync to Nuvio"** on the web dashboard).
2. The script will automatically:
   - Add the addon manifest to Nuvio's installed addons.
   - Inject all 6 Collections and 25 folders into Nuvio Collections.
   - Pin them to the top of your Nuvio Home Screen.
   - Create automatic backups (`*.bak`) of your existing configuration.
3. Restart Nuvio!

#### Option B: Manual Addon Installation
1. Open Nuvio Desktop.
2. Go to **Settings** -> **Addons** -> **Add Custom Addon**.
3. Paste:
   ```
   http://127.0.0.1:7077/manifest.json
   ```
4. Click **Install**. All 28 catalogs will instantly appear in Nuvio!

#### Option C: Import Native Collections JSON
1. Open Nuvio Desktop.
2. Go to **Settings** -> **Collections** -> **Import Collections**.
3. Select or paste the contents of **`nuvio_hindi_collections.json`**.
4. Save and enjoy custom tabbed rows with landscape posters on your home screen!

---

## 🛠️ Project Structure

```
E:\Nuvio Catalog\
├── server.js                      # Express server for Stremio/Nuvio protocol & web UI
├── catalogs.js                    # Catalog definitions & TMDB query parameters
├── tmdb.js                        # TMDB API client with caching & meta resolver
├── nuvio_hindi_collections.json   # Native Nuvio collections export/import file
├── generate_collections.js        # Collections pack generator script
├── sync_to_nuvio.js               # Auto-sync tool for Nuvio preferences
├── test.js                        # Automated test suite
├── start.bat                      # Windows 1-click startup
├── start_background.vbs           # Silent background runner
├── stop.bat                       # Server shutdown utility
├── sync_nuvio.bat                 # 1-click Nuvio sync script
├── package.json                   # Project dependencies
└── public/
    ├── index.html                 # Sleek web dashboard
    └── nuvio_hindi_collections.json # Web downloadable collections
```

---

## 🧪 Testing

To run the automated test suite verifying TMDB connectivity, metadata parsing, and catalog integrity:
```bash
npm test
```
All 10 tests should pass with green checks!
