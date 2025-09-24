const express = require('express');
const route= express.Router();
const { createCountry, countries, getCountry, updateCountry } = require('../Controllers/CountriesController.js');
route.post('/country/create',createCountry); 
route.get('/country',countries);
route.get('/country/:id',getCountry);
route.put('/country/update/:id',updateCountry);
module.exports=route 
 