const express = require('express'); 
const {bannersApi,bannerId} = require('../../Controllers/api/BannersApiController');
const route= express.Router(); 
route.get('/banners',bannersApi ); 
 route.get('/banners/:id',bannerId);
 module.exports =route