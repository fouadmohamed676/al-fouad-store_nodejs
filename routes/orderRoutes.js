const express = require('express');
const { createOrder, Orders, getOrder, updateOrder } = require('../Controllers/OrderController');
const authData = require('../middleware/verficateToken');
const route= express.Router(); 
route.post('/order/create',createOrder);
route.get('/order',authData,Orders);
route.get('/order/:id',getOrder);
route.put('/order/:id',updateOrder);
 
module.exports=route 
 