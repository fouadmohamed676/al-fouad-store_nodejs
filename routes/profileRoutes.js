const express = require('express');
const route= express.Router(); 
const { createProfile, getProfile, updateProfile, Profiles, viewProfiles } = require('../Controllers/ProfileController.js');
 route.post('/profile/create',createProfile);
route.post('/admin/profile/create',createProfile);
route.get('/profile',Profiles);
route.get('/profile',viewProfiles); 
route.get('/profile/:id',getProfile);
route.put('/profile/:id',updateProfile);
module.exports=route 
