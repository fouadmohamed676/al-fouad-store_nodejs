const express = require('express');
const { adminProducts, adminCreateProduct,
   adminUpdateProduct, adminGetProduct,
    adminDeleteProduct, adminRestoreProduct,
     adminDetailsProduct, adminCreateProductSizes,
      adminCreateProductColor, adminCreateSimilarProduct,
       adminCreateProductImages } = require('../../Controllers/admin/productController');
const route= express.Router();
const multer = require('multer');
 const db = require('../../models');
   const diskStorage=multer.diskStorage({
    destination:function(req,file,cb){ 
         cb(null,'images') //images are named of folder-> images
    },
    filename:function(req,file,cb){ 
        const ext=file.mimetype.split('/')[1]
         fileName=`user-${Date.now()}.${ext}`
        cb(null,fileName)
    }
})
const upload=multer({storage:diskStorage})
route.post('/add',upload.single('image'),adminCreateProduct);  
route.post('/addImage/:id', upload.array('image', 5),adminCreateProductImages)
route.post('/addSize/:id',adminCreateProductSizes); 
route.post('/addColor/:id',adminCreateProductColor); 
route.post('/addSimilarProduct/:id',adminCreateSimilarProduct); 
route.get('/show',adminProducts); 
route.get('/edit/:id',adminGetProduct);
route.get('/details/:id',adminDetailsProduct);
route.get('/delete/:id',adminDeleteProduct);
route.get('/restore/:id',adminRestoreProduct);
route.post('/update/:id',upload.single('image'),adminUpdateProduct) 
route.get('/add',async(req , res,next)=>{  
  const categories=await db.Categories.findAll() 
   return  res.status(200).render('products/create',{  
          categories:categories
    })           
});  

module.exports=route  