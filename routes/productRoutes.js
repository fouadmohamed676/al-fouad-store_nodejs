const express = require('express');
const route= express.Router(); 
const {createProduct, products,myProductImages,getProduct, updateProduct, getProductFk} = require('../Controllers/ProductController.js');
const authData = require('../middleware/verficateToken.js');
const multer = require('multer'); 
const diskStorage=multer.diskStorage({
    destination:function(req,file,cb){ 
         cb(null,'images')
    },
    filename:function(req,file,cb){ 
        const ext=file.mimetype.split('/')[1]
         fileName=`${Date.now()}.${ext}`
        cb(null,fileName)
    }
});
const upload=multer({storage:diskStorage});
route.post('/product/create',upload.single('image'),authData,createProduct);
route.get('/product',products);
route.get('/product/:id',getProductFk);
route.get('/productFk/:id',getProduct);
route.get('/pro-images/:id',authData,myProductImages);
route.put('/product/:id',authData,updateProduct);
module.exports=route 
 