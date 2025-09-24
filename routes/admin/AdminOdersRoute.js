const express = require('express');
 const route= express.Router();
  const db = require('../../models'); 
const { orders, createOrder } = require('../../Controllers/admin/AdminOrdersController');
route.post('/add',createOrder); 
route.get('/show', orders); 
// route.get('/edit/:id',getCategory);
// route.get('/delete/:id',);
// route.get('/restore/:id',);
// route.post('/update/:id',getCategory) 
route.get('/add',async(req , res,next)=>{  
  const products=await db.Product.findAll() ;
  const users=await db.User.findAll(); 
   return  res.status(200).render('orders/add',{  
          products:products,
          users:users
    })           
});  

module.exports=route  