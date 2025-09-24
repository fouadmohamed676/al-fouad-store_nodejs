const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const db = require('../../models');
const session =require('express-session');
const express = require('express').Router; 
const app = express();
const passport=require('passport');  
const MySQLStore = require('express-mysql-session')(session);
const adminRegister=async function(req, res, next) {
     db.User.count({where:{email:req.body.email}}).then(doc=> {
        if (doc!=0) {
            res.status(500).json({
                success: false, 
                msg:"this Email is already registered"})
        } else{
            const privateKey ='knsnfdsnfjndskjfdsfbkjd797jbdsfbdsfbkdsbfkds'
            const token_= jwt.sign({email:req.body.email,userName:req.body.userName,role:"user"},privateKey,{
                expiresIn:'24h'
            })
            bcrypt.hash(req.body.password,10).then(hashPassword=>{
                db.User.create({
                    userName:req.body.userName,
                    email:req.body.email,
                    password:hashPassword,
                    CountryId:req.body.CountryId,
                    token:token_
                }).then((response)=>
                res.status(201).json({
                    success:true, 
                    data:response}))
                .catch((err)=>res.status(400).send(err));
            })
        }
    }) 
}
const privateKey ='knsnfdsnfjndskjfdsfbkjd797jbdsfbdsfbkdsbfkds'
const adminLogin=async function(req, res, next) {
   await db.User.findOne({where:{email:req.body.email}}).then(user=>{
         
    console.log('admin login ',req.body.email );
        if (!user) {
            res.status(401);
        }else{
            bcrypt.compare(req.body.password,user.password).then(same=>{   
                if (same){ 
                     jwt.sign({
                        User:{
                        id:user.id,
                        email:user.email,
                        userName:user.userName
                        }
                    },privateKey,{expiresIn:'1h'}) 
                    req.session.user=user;
                    req.session.authorized=true;
                    console.log('user Information',req.session.user);
                    res.status(200).render("index",{user:user})   
                }else{
                    res.status(401).json({
                        success:false,
                        message:'invalid email and password!'});
                }
             })
        }
     
})
}

// const options = {
//     host: 'localhost',
//     port: 3306,
//     user: 'root',
//     password: null,
//     database: 'nodejs_test'
// };

// const sessionStore = new MySQLStore(options);
 
// app.use(session({  
//     key:'key',
//     secret: 'keyboard cat',
//     resave: false,
//     saveUninitialized: true,
//     store: sessionStore,
//     cookie:{
//         maxAge:1000*60*24
//     } 
// }));
// console.log('session-store', sessionStore);
 


module.exports = {adminLogin,adminRegister}