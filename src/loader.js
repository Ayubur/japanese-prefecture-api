const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "../data");

const prefectureMap = {};
const cityIndexByPrefecture = {};

function loadData() {
  const files = fs.readdirSync(dataDir);

  for (const file of files) {
    if (!file.endsWith(".json")) continue;

    const key = file.replace(".json", "").toLowerCase();
    const raw = fs.readFileSync(path.join(dataDir, file), "utf-8");
    const parsed = JSON.parse(raw);

    prefectureMap[key] = parsed;

    cityIndexByPrefecture[key] = {};

    parsed.result.cities.forEach((city) => {
      cityIndexByPrefecture[key][city.name] = city;
    });
  }
}

function getAllPrefectures() {
  return Object.entries(prefectureMap).map(([key, value]) => ({
    name: value.result.name,
  }));
}

function getPrefecture(name) {
  return prefectureMap[name.toLowerCase()];
}

function getCities(name) {
  const pref = getPrefecture(name);
  if (!pref) return null;

  return pref.result.cities.map((c) => ({
    name: c.name,
  }));
}

function getTowns(prefecture, cityName) {
  const city = cityIndexByPrefecture[prefecture]?.[cityName];
  if (!city) return null;

  return city.towns;
}

module.exports = {
  loadData,
  getAllPrefectures,
  getPrefecture,
  getCities,
  getTowns,
};
