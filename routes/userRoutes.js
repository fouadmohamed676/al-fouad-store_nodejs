const express = require('express');
const route= express.Router();
const  authData  = require('../middleware/verficateToken.js');
const { getUsers,getUsersById,updateUser} = require('../Controllers/UserController.js');
const { register, login } = require('../Controllers/AuthUser.js');
route.post('/user/register',register);
route.post('/user/login',(req,res,next)=>{
    login(req.body.email,req.body.password).then((token)=>
        res.status(200).json({token:token}
    )).catch((err)=>res.status(401).json({error:err})) 
})
route.get('/user',authData,getUsers);
route.get('/user/:id',authData,getUsersById);
route.put('/user/update/:id',updateUser);

module.exports=route 
 