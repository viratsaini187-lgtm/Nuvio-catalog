// Script to safely sync / install Hindi Catalogs and Collections directly into Nuvio
const fs = require("fs");
const path = require("path");

const NUVIO_CONFIG_DIR = path.join(
  process.env.APPDATA || path.join(process.env.USERPROFILE, "AppData", "Roaming"),
  "Nuvio"
);

const ADDON_URL = "http://127.0.0.1:7077/manifest.json";

function backupFile(filePath) {
  if (fs.existsSync(filePath)) {
    const backupPath = `${filePath}.bak`;
    fs.copyFileSync(filePath, backupPath);
    console.log(`Backup created: ${backupPath}`);
  }
}

function escapePropertyKey(str) {
  return str.replace(/:/g, "\\:").replace(/=/g, "\\=");
}

function applySync() {
  if (!fs.existsSync(NUVIO_CONFIG_DIR)) {
    throw new Error(`Nuvio configuration directory not found at: ${NUVIO_CONFIG_DIR}`);
  }

  const results = [];

  // ==================== 1. SYNC ADDONS ====================
  const addonsFile = path.join(NUVIO_CONFIG_DIR, "nuvio_addons.properties");
  if (fs.existsSync(addonsFile)) {
    backupFile(addonsFile);
    let content = fs.readFileSync(addonsFile, "utf8");

    // Match installed_addon_urls_1
    const urlMatch = content.match(/installed_addon_urls_1=(.*)/);
    let urls = [];
    if (urlMatch) {
      try {
        const rawJson = urlMatch[1].replace(/\\:/g, ":").replace(/\\=/g, "=");
        urls = JSON.parse(rawJson);
      } catch (e) {
        console.warn("Could not parse installed_addon_urls_1:", e.message);
      }
    }

    if (!urls.includes(ADDON_URL)) {
      urls.unshift(ADDON_URL); // Add to top
    }

    // Match addon_enabled_states_1
    const stateMatch = content.match(/addon_enabled_states_1=(.*)/);
    let states = {};
    if (stateMatch) {
      try {
        const rawJson = stateMatch[1].replace(/\\:/g, ":").replace(/\\=/g, "=");
        states = JSON.parse(rawJson);
      } catch (e) {
        console.warn("Could not parse addon_enabled_states_1:", e.message);
      }
    }
    states[ADDON_URL] = true;

    // Format back into properties format
    const escapedUrls = JSON.stringify(urls).replace(/:/g, "\\:").replace(/=/g, "\\=");
    const escapedStates = JSON.stringify(states).replace(/:/g, "\\:").replace(/=/g, "\\=");

    content = content.replace(/installed_addon_urls_1=.*/, `installed_addon_urls_1=${escapedUrls}`);
    content = content.replace(/addon_enabled_states_1=.*/, `addon_enabled_states_1=${escapedStates}`);

    fs.writeFileSync(addonsFile, content, "utf8");
    results.push("Added Nuvio Hindi Catalog addon to nuvio_addons.properties");
  }

  // ==================== 2. SYNC COLLECTIONS ====================
  const collectionsFile = path.join(NUVIO_CONFIG_DIR, "nuvio_collections.properties");
  const newCollectionsPath = path.join(__dirname, "nuvio_hindi_collections.json");

  if (fs.existsSync(newCollectionsPath) && fs.existsSync(collectionsFile)) {
    backupFile(collectionsFile);
    const newCollections = JSON.parse(fs.readFileSync(newCollectionsPath, "utf8"));
    let content = fs.readFileSync(collectionsFile, "utf8");

    const collMatch = content.match(/collections_1=(.*)/s);
    let existingCollections = [];
    if (collMatch) {
      try {
        const rawJson = collMatch[1].replace(/\\:/g, ":").replace(/\\=/g, "=");
        existingCollections = JSON.parse(rawJson);
      } catch (e) {
        console.warn("Could not parse existing collections_1:", e.message);
      }
    }

    // Filter out old versions of our collections by ID
    const newIds = new Set(newCollections.map((c) => c.id));
    const merged = [
      ...newCollections,
      ...existingCollections.filter((c) => !newIds.has(c.id))
    ];

    const escapedMerged = JSON.stringify(merged).replace(/:/g, "\\:").replace(/=/g, "\\=");
    content = content.replace(/collections_1=.*/s, `collections_1=${escapedMerged}`);

    fs.writeFileSync(collectionsFile, content, "utf8");
    results.push(`Injected ${newCollections.length} Desi collections into nuvio_collections.properties`);
  }

  // ==================== 3. SYNC HOME CATALOG SETTINGS ====================
  const homeFile = path.join(NUVIO_CONFIG_DIR, "nuvio_home_catalog_settings.properties");
  if (fs.existsSync(homeFile)) {
    backupFile(homeFile);
    let content = fs.readFileSync(homeFile, "utf8");
    const homeMatch = content.match(/home_catalog_settings_1=(.*)/s);

    if (homeMatch) {
      try {
        const rawJson = homeMatch[1].replace(/\\:/g, ":").replace(/\\=/g, "=");
        const homeSettings = JSON.parse(rawJson);
        const items = homeSettings.items || [];

        // Check if our collections already exist in home items
        const existingKeys = new Set(items.map((i) => i.key));

        const newHomeItems = [
          { key: "collection_bollywood_cinema", customTitle: "", enabled: true, heroSourceEnabled: true, order: 0 },
          { key: "collection_desi_series", customTitle: "", enabled: true, heroSourceEnabled: true, order: 1 },
          { key: "collection_indian_ott", customTitle: "", enabled: true, heroSourceEnabled: false, order: 2 },
          { key: "collection_bolly_genres", customTitle: "", enabled: true, heroSourceEnabled: false, order: 3 },
          { key: "collection_bolly_superstars", customTitle: "", enabled: true, heroSourceEnabled: false, order: 4 },
          { key: "collection_bolly_decades", customTitle: "", enabled: true, heroSourceEnabled: false, order: 5 }
        ];

        // Shift existing orders
        const filteredExisting = items.filter((i) => !newHomeItems.some((n) => n.key === i.key));
        filteredExisting.forEach((item, idx) => {
          item.order = idx + newHomeItems.length;
        });

        homeSettings.items = [...newHomeItems, ...filteredExisting];

        const escapedHome = JSON.stringify(homeSettings).replace(/:/g, "\\:").replace(/=/g, "\\=");
        content = content.replace(/home_catalog_settings_1=.*/s, `home_catalog_settings_1=${escapedHome}`);
        fs.writeFileSync(homeFile, content, "utf8");
        results.push("Prioritized Indian Hindi collections on Nuvio Home Screen");
      } catch (e) {
        console.warn("Could not update home settings:", e.message);
      }
    }
  }

  return {
    success: true,
    message: "Successfully synchronized Indian Hindi Catalogs & Collections with Nuvio!",
    changes: results
  };
}

if (require.main === module) {
  try {
    const res = applySync();
    console.log("=========================================");
    console.log(res.message);
    res.changes.forEach((c) => console.log(` ✔ ${c}`));
    console.log("=========================================");
    console.log("Restart Nuvio to see the new catalogs and collections!");
  } catch (err) {
    console.error("Sync failed:", err.message);
  }
}

module.exports = { applySync };
