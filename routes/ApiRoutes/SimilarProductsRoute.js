const express = require('express'); 
const { similarApi } = require('../../Controllers/api/SimilarProductController');
   const route= express.Router();
    
route.get('/:id',similarApi);   
module.exports=route  