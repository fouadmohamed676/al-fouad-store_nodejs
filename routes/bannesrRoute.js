const express = require('express');
const { createBanners, banners, updateBanner, getBannerFk, restoreBanner, deleteBanner } = require('../Controllers/BannersController');
const db = require('../models');
const route= express.Router();
route.post('/add',createBanners); 
route.get('/show',banners);
route.get('/show/:id',getBannerFk);
route.put('/update/:id',updateBanner);
route.get('/restore/:id',restoreBanner);
route.get('/delete/:id',deleteBanner);

route.get('/add',async(req , res,next)=>{
    const result=await db.Product.findAll({where:{status_id:1}}) 
    const status=0
     res.status(200).render('banners/create',{products: result, status:status})           
 })
module.exports=route 
 