const express = require('express');
const { createSize, Size, getSize, updateSize } = require('../Controllers/SizeController');
  const route= express.Router();
 
route.post('/add',createSize); 
route.get('/show',Size); 
route.get('/edit/:id',getSize);
// route.get('/delete/:id',adminDeleteProduct);
// route.get('/restore/:id',adminRestoreProduct);
route.post('/update/:id',updateSize) 
route.get('/add',async(req , res,next)=>{   
   return  res.status(200).render('size/create')           
});  

module.exports=route  