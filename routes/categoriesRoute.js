const express = require('express'); 
const { createCategory, categories, getCategory, updateCategory, getProductByCategory, deleteCategory, restoreCategory } = require('../Controllers/CategoriesController');
 const route= express.Router();
  
route.post('/add',createCategory); 
route.get('/show',categories); 
route.get('/product/:id',getProductByCategory);
route.get('/edit/:id',getCategory);
route.post('/update/:id',updateCategory);
route.get('/delete/:id',deleteCategory);
route.get('/restore/:id',restoreCategory);

route.get('/add',async(req , res,next)=>{   
   return  res.status(200).render('categories/create')           
})
module.exports=route  