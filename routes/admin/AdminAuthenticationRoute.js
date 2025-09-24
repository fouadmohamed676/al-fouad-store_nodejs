if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}
const express = require('express')
const app = express()    
const { adminRegister } = require('./Auth.js');
const { adminLogin } = require('../../Controllers/admin/AuthinticationAdminController.js');
 
app.get('/login',async(req , res,next)=>{   
 return res.status(200).render('auth/login');    
});
 
app.post('/register',adminRegister);

// route.post('/login',passport.authenticate('local',{successRedirect:'index',failureRedirect:'/admin/login'})) ;

app.post('/login',adminLogin);


  app.get('/register',async(req , res,next)=>{   
     return  res.status(200).render('auth/register')           
  });


module.exports=app 
 