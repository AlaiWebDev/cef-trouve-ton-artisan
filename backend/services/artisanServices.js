const Artisan = require('../models/artisanModel');

exports.getAllArtisans = () => {
  return Artisan.find();
};