const express = require('express');
const { createUserProfile, myProfiles, adminGetProfile, adminUpdateProfile } = require('../../Controllers/api/AdminProfilesController.js');
const route= express.Router(); 
route.post('/add',createUserProfile); 
route.get('/show',myProfiles); 
route.get('/edit/:id',adminGetProfile);
route.put('/update/:id',adminUpdateProfile);

route.get('/add', (req , res,next)=>{  // لما المستخدم يكتب الرابط دا 
   res.render('profiles/create');           // بمشي للصفحه دي
});  
module.exports=route  

// route.get('/profiles/add' , (req , res,next)=>{  // لما المستخدم يكتب الرابط دا 
//   res.render('profiles/create');           // بمشي للصفحه دي
// });  