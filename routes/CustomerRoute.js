const express = require('express');
const { createCustomer, Customers, getCustomer, updateCustomer } = require('../Controllers/CustomerController');
const authData = require('../middleware/verficateToken');
const route= express.Router(); 
route.post('/customer/create',authData,createCustomer);
route.get('/customer',authData,Customers);
route.get('/customer/:id',getCustomer);
route.put('/customer/:id',authData,updateCustomer);
 
module.exports=route 
 