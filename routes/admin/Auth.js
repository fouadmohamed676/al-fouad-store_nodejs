if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}
const LocalStrategy=require('passport-local').Strategy;
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const db = require('../../models');
const session =require('express-session');
const express = require('express').Router; 
const app = express();
const passport=require('passport');  
const MySQLStore = require('express-mysql-session')(session);
// const passport=require('../../passport-config.js') 

const isAuth=(req, res,next) => { 
    if (res.locals.user) {
        
        next();
    }else{
        
    console.log('isAuth user : ',res.locals.user);
      res.status(200).render('auth/login')  
    }
}

// passport.use(new localStrategy(
//     function(username, password, done) {
//       User.findOne({ username: username }, function (err, user) {
//         if (err) { return done(err); }
//         if (!user) { return done(null, false); }
//         if (!user.verifyPassword(password)) { return done(null, false); }
//         return done(null, user);
//       });
//     }
//   ));

// passport.serializeUser(function(user, done) {
//     console.log('serial new user', user);
//     done(null, user.id);
//   });
  
//   passport.deserializeUser(function(id, done) {
//     User.findById(id, function (err, user) {
//       done(err, user);
//     });
//   });
//  app.use(session({
//      secret: process.env.SESSION_SOCKET,
//      resave: false,
//      saveUninitialized: false
//    }))

  const adminRegister=async function(req, res, next) {
       db.User.count({where:{email:req.body.email}}).then(doc=> {
          if (doc!=0) {
            return done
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
                  res.status(201).render('auth/login'))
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
 
                         res.locals.user = user
                         
                         passport.authenticate('local');  
                        res.status(500).render('index');
                  }else{
                      res.status(401).json({
                          success:false,
                          message:'invalid email and password!'});
                  }
               })
          }
       
  })
  }
 
  passport.use(new LocalStrategy(
    function(email, password, done) { 
      User.findOne({ email:email}, function (err, user) {
        if (err) { return done(err); }
        if (!user) { return done(null, false); }
        if (!user.verifyPassword(password)) { return done(null, false); }
        return done(null, user);
      });
    }
  ));
  passport.serializeUser(function(user, done) {
    done(null, user.id);
  });
  
  passport.deserializeUser(function(id, done) {
    User.findById(id, function (err, user) {
        console.log('user found',user);
      done(err, user);
    });
  });




// passport.use('local.login', new localStrategy( 
//     function(email, password,done){
//         console.log('request: ',done);
//    db.User.findOne({where:{email:email}}).then(user=>{
      
//          if (!user) { 
            // console.log('User not found',sessionStore);
//          }else{
//              bcrypt.compare(password,user.password).then(same=>{   
//                  if (same){  
//                      console.log('success ',user);
//                     return done(null, user);
//                  }else{
//                      res.status(401).json({
//                          success:false,
//                          message:'invalid email and password!'});
//                  }
//               })
//          }})
// }))
 



  module.exports = {adminLogin,adminRegister,isAuth}