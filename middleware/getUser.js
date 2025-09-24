const express = require('express');
const app = express();

const getUser=(req,res)=>{  
if (!req.session.userinfo) {
     app.get('/login',async(req , res,next)=>{   
         res.status(403).render('auth/login');     
        });
}
return user
}
module.exports={getUser}