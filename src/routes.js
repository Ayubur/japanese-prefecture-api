const express = require("express");
const {
  getAllPrefectures,
  getPrefecture,
  getCities,
  getTowns,
} = require("./loader");
const { NotFoundError } = require("./errors");

const router = express.Router();

// Get all prefectures
router.get("/", (req, res) => {
  res.json({
    message:
      "APIs for fetching Japanese cities and towns along with zip codes based on prefecture",
  });
});

// Get all prefectures
router.get("/prefectures", (req, res) => {
  const prefectures = getAllPrefectures();

  res.json({
    prefectures,
  });
});

// Get cities of a prefecture
router.get("/prefecture/:name/cities", (req, res, next) => {
  try {
    const name = req.params.name.trim().toLowerCase();

    const pref = getPrefecture(name);
    if (!pref) {
      throw new NotFoundError(`Prefecture '${name}' not found`);
    }

    const cities = getCities(name);

    res.json({
      prefecture: pref.result.name,
      cities,
    });
  } catch (err) {
    next(err);
  }
});

// Get towns of a city
router.get("/prefecture/:name/city/:cityName/towns", (req, res, next) => {
  try {
    const name = req.params.name.trim().toLowerCase();
    const cityName = req.params.cityName.trim().toLowerCase();

    const pref = getPrefecture(name);
    if (!pref) {
      throw new NotFoundError(`Prefecture '${name}' not found`);
    }

    const towns = getTowns(name, cityName);
    if (!towns) {
      throw new NotFoundError(
        `City '${cityName}' not found in prefecture '${name}'`,
      );
    }

    res.json({
      prefecture: pref.result.name,
      cityName,
      towns,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
