const express = require('express');
 const route= express.Router();
  const db = require('../../models'); 
const { createCategory, categories, getCategory } = require('../../Controllers/CategoriesController');
route.post('/add',createCategory); 
route.get('/show', categories); 
route.get('/edit/:id',getCategory);
// route.get('/delete/:id',);
// route.get('/restore/:id',);
route.post('/update/:id',getCategory) 
route.get('/add',async(req , res,next)=>{  
  const categories=await db.Categories.findAll() 
   return  res.status(200).render('categories/create',{  
          categories:categories
    })           
});  

module.exports=route  