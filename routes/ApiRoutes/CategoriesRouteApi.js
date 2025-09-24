const express = require('express'); 
const { categories, getProductCategory } = require('../../Controllers/api/CategoriesControllerApi');
const route= express.Router();
    
route.get('/categories/show',categories);   
route.get('/categories/product/:id',getProductCategory);   
module.exports=route  