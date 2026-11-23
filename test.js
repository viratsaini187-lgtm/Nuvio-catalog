// Automated test runner for Nuvio Hindi Catalog
const { CATALOGS } = require("./catalogs");
const { getCatalogItems, getDetailedMeta } = require("./tmdb");
const fs = require("fs");
const path = require("path");

async function runTests() {
  console.log("==================================================");
  console.log("🧪 Running Nuvio Hindi Catalog Test Suite...");
  console.log("==================================================");

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(` ✔ PASS: ${message}`);
      passed++;
    } else {
      console.error(` ❌ FAIL: ${message}`);
      failed++;
    }
  }

  // Test 1: Catalogs count
  assert(CATALOGS.length >= 25, `Configured ${CATALOGS.length} catalogs (expected >= 25)`);

  // Test 2: Fetch Trending Hindi Movies
  try {
    const trending = CATALOGS.find((c) => c.id === "hindi_trending_movies");
    const movies = await getCatalogItems(trending, { skip: 0 });
    assert(movies.length > 0, `Fetched ${movies.length} trending Hindi movies`);
    console.log(`   Sample: "${movies[0]?.name}" (${movies[0]?.releaseInfo}), Rating: ${movies[0]?.imdbRating}`);
  } catch (e) {
    assert(false, `Trending movies failed: ${e.message}`);
  }

  // Test 3: Fetch Trending Hindi Web Series
  try {
    const seriesCat = CATALOGS.find((c) => c.id === "hindi_trending_series");
    const shows = await getCatalogItems(seriesCat, { skip: 0 });
    assert(shows.length > 0, `Fetched ${shows.length} trending Hindi web series`);
    console.log(`   Sample: "${shows[0]?.name}" (${shows[0]?.releaseInfo}), Rating: ${shows[0]?.imdbRating}`);
  } catch (e) {
    assert(false, `Trending series failed: ${e.message}`);
  }

  // Test 4: Fetch South Hindi Dubbed Hits
  try {
    const southCat = CATALOGS.find((c) => c.id === "hindi_dubbed_hits");
    const southHits = await getCatalogItems(southCat, { skip: 0 });
    assert(southHits.length > 0, `Fetched ${southHits.length} South Hindi Dubbed blockbusters`);
    console.log(`   Sample: "${southHits[0]?.name}" (${southHits[0]?.releaseInfo})`);
  } catch (e) {
    assert(false, `South hits failed: ${e.message}`);
  }

  // Test 5: Fetch Top Rated Hindi Classics
  try {
    const topCat = CATALOGS.find((c) => c.id === "hindi_top_rated_movies");
    const topRated = await getCatalogItems(topCat, { skip: 0 });
    assert(topRated.length > 0, `Fetched ${topRated.length} top-rated Hindi movies`);
    console.log(`   Sample: "${topRated[0]?.name}" (${topRated[0]?.releaseInfo}), Rating: ${topRated[0]?.imdbRating}`);
  } catch (e) {
    assert(false, `Top rated failed: ${e.message}`);
  }

  // Test 6: Detailed Meta lookup
  try {
    // 3 Idiots TMDB ID = 20453
    const meta = await getDetailedMeta("movie", "tmdb:20453");
    assert(meta && meta.name === "3 Idiots", `Detailed metadata lookup for "3 Idiots" (got "${meta?.name}")`);
    assert(meta?.cast && meta.cast.length > 0, `Meta includes cast: ${meta?.cast?.slice(0, 3)?.join(", ")}`);
  } catch (e) {
    assert(false, `Meta lookup failed: ${e.message}`);
  }

  // Test 7: Collections JSON validation
  try {
    const collFile = path.join(__dirname, "nuvio_hindi_collections.json");
    assert(fs.existsSync(collFile), "nuvio_hindi_collections.json exists");
    const collections = JSON.parse(fs.readFileSync(collFile, "utf8"));
    assert(collections.length >= 5, `Collections pack contains ${collections.length} collections`);
    const totalFolders = collections.reduce((s, c) => s + c.folders.length, 0);
    assert(totalFolders >= 20, `Collections pack contains ${totalFolders} total folders`);
  } catch (e) {
    assert(false, `Collections JSON failed: ${e.message}`);
  }

  console.log("==================================================");
  console.log(`Test Results: ${passed} Passed, ${failed} Failed`);
  console.log("==================================================");

  if (failed > 0) process.exit(1);
}

runTests();
