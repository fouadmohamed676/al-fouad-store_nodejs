const express = require('express');
const { createColor, Colors, getColor, updateColor, deleteColor, restoreColor } = require('../Controllers/ColorsController');
 const route= express.Router();
 
route.post('/add',createColor); 
route.get('/show',Colors); 
route.get('/edit/:id',getColor);
route.get('/delete/:id',deleteColor);
route.get('/restore/:id',restoreColor);
route.post('/update/:id',updateColor) 
route.get('/add',async(req , res,next)=>{   
   return  res.status(200).render('colors/create')           
});  

module.exports=route  