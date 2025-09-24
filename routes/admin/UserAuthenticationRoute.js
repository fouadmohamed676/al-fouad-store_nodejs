const express = require('express');
const route= express.Router();  
const { userLogin, userRegister } = require('../../Controllers/api/Authorization.js');
 
route.post('/user/app/register',userRegister);
route.post('/user/app/login',userLogin)

// route.get('/user',authData,getUsers);
// route.get('/user/:id',authData,getUsersById);
// route.put('/user/update/:id',updateUser);

module.exports=route 
 