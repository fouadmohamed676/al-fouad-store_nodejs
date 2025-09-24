const express = require('express');
const { bannersApi } = require('../../Controllers/api/BannersApiController');
 const route= express.Router();
 route.get('/show',bannersApi);
