const db = require("../../models");
const adminCreateProduct=async function(req, res, next) { 
  console.log("request new product : file ",req.file);
   if (req.file==null) {

    console.log("no file");
    const result=  await db.Product.create({
      price:req.body.price,
      description:req.body.description,
      image:'no_image.jpg',
      name:req.body.name,
      CategoryId:req.body.CategoryId
  })
  if (result) { 
      res.status(201).redirect('/'); 
    } 
  }else{
  const result=  await db.Product.create({
    price:req.body.price,
    description:req.body.description,
    image:req.file.filename,
    name:req.body.name,
    CategoryId:req.body.CategoryId
})
if (result) { 
    res.status(201).redirect('/'); 
  } 
}
}
const adminProducts=async function(req, res,next){
  const result=await db.Product.findAll({order:[['id','DESC']],include:[db.Categories,{model:db.Colors,
    attributes: ["name"],
    through: {
      attributes: ["ProductId", "ColorId"]  
    }
  },
  {model:db.Size, attributes: ["name"],
    through: {
      attributes: ["ProductId", "SizeId"]
    }
  }
]})
      if(!result||result.length==0){
    res.status(500).render('products/show',{
       message: 'Product not found'
       , result:result
    })
    }else
        res.status(200).render('products/show',{  
        result:result
    })
}
const adminUpdateProduct =async function(req, res,next){   
  const img=req.file;
  if(img==null){
    const name =req.body.name;
    const description =req.body.description
    const price =req.body.price
    const CategoryId=req.body.CategoryId  
    await db.Product.update({price, description,name,CategoryId},
      {where:{id:req.params.id}})
      
     res.status(200).redirect('/');
  }else{
    const name =req.body.name;
    const description =req.body.description
    const price =req.body.price
    const CategoryId=req.body.CategoryId 
    const image=req.file.filename;
    const result= await db.Product.update({price, description,name,CategoryId,image},
      {where:{id:req.params.id}})
   
   if (result) {  
     res.status(200).redirect('/');
  }
}
}
const adminDeleteProduct =async function(req, res,next){  
   
  const result= await db.Product.update({status_id:0},
    {where:{id:req.params.id}})
   if (result) {  
     res.status(200).redirect('back');
  }
}
const adminRestoreProduct =async function(req, res,next){  
   
  const result= await db.Product.update({status_id:1},
    {where:{id:req.params.id}})
   if (result) {  
     res.status(200).redirect('back');
  }
}
const adminGetProduct=async function(req, res,next){ 
    const categories= await db.Categories.findAll({order:[['id','DESC']]}); 
    const colors= await db.Colors.findAll({order:[['id','DESC']]}); 
    const sizes= await db.Size.findAll({order:[['id','DESC']]}); 
    const products= await db.Product.findAll({order:[['id','DESC']]}); 
    const result=await db.Product.findOne({where:{id:req.params.id},include:[db.Categories,{model:db.Colors,
        attributes: ["name"],
        through: {
          attributes: ["ProductId", "ColorId"]
        }
      },
      {
        model:db.Size, attributes: ["name"],
        through:{ attributes: ["ProductId", "SizeId"] }
      } 
    ]})
    if (result){ 
        res.status(200).render('products/update',{result:result,categories:categories,colors:colors,sizes:sizes,products:products});
    }else{
      res.status(500).redirect('back');
    }  
}
const adminCreateProductSizes = async function(req, res, next) {
 
  const product=req.body.ProductId
  const size=req.body.SizeId 

  try {
  for (let index = 0; index < size.length; index++) {
    const element = size[index];
    const sizes = db.ProductSize.findAll({where:{SizeId:element}})
    if (sizes>0) { 
    }else{
    var result=  await db.ProductSize.create({ProductId:product,SizeId:element})
 
    } 
  }    
    if (result) {
      res.status(201).redirect('back'); 
    }else{
    var err_msg = "Some error , plz register again.";
      res.status(500).render('back',{
        err_msg:err_msg
      });
      console.log("error", err_msg);
    }
  } catch (error) {
    var err_msg = "Some error , plz register again.";

    res.status(500).redirect('back');
  }
 
}
const adminCreateProductImages = async function(req, res, next) {
  
        
  try { 
    const imagesReq=req.files
    for (let index = 0; index < imagesReq.length; index++) {
      const element = imagesReq[index].filename; 
      await db.ProductImages.create({image:element,ProductId:req.body.ProductId});
   }  
      res.status(201).redirect('back');  
  } catch (error) { 
    console.log("error creating image", error);
    res.status(500).redirect('back');
  }
 
}
const adminCreateProductColor = async function(req, res, next) {
 console.log("request",req.body);
  const product=req.body.ProductId
  const color=req.body.ColorId 
  try {
  for (let index = 0; index < color.length; index++) {
    const element = color[index];
    const colors = db.ProductColors.findAll({where:{ColorId:element}})
    if (colors>0) { 
    }else{
    var result=  await db.ProductColors.create({ProductId:product,ColorId:element})
    } 
  }    
    if (result) {
      res.status(201).redirect('back'); 
    }else{
    var err_msg = "Some error , plz register again.";
      res.status(500).redirect('back');
      console.log("error", err_msg);
    }
  } catch (error) {
    var err_msg = "Some error , plz register again.";
    console.log("error",error);
    res.status(500).redirect('back');
  }
 
}
const adminCreateSimilarProduct = async function(req, res, next) {
  console.log("request",req.body);
   const product=req.body.ProductId
   const similar=req.body.similarProductId 
   try {
   for (let index = 0; index < similar.length; index++) {
     const element = similar[index];
     const similars = db.SimilarProducts.findAll({where:{similarProductId:element}})
     if (similars>0) { 
     }else{
     var result=  await db.SimilarProducts.create({ProductId:product,similarProductId:element})
     } 
   }    
     if (result) {
       res.status(201).redirect('/'); 
     }else{
     var err_msg = "Some error , plz register again.";
       res.status(500).redirect('back');
       console.log("error", err_msg);
     }
   } catch (error) { 
     console.log("error",error);
     res.status(500).redirect('back');
   }
  
 }
const adminDetailsProduct=async function(req, res,next){
  const images= await db.ProductImages.findAll({where:{ProductId:req.params.id}},{order:[['id','DESC']]}); 
      
    const result=await db.Product.findOne({where:{id:req.params.id},include:[db.Categories,{model:db.Colors,
        attributes: ["name"],
        through: {
          attributes: ["ProductId", "ColorId"]
        }
      },
      { 
        model:db.Size,attributes:["name"],
        through:{attributes: ["ProductId","SizeId"]
        }
      }
    ]})
    const similar= await db.SimilarProducts.findAll({where:{similarProductId:result.id},include:[db.Product]});
    if (result){  
        res.status(200).render('products/details',{result:result,images:images});
    }  
}
module.exports ={
  adminCreateProductImages,adminCreateSimilarProduct,
  adminCreateProductSizes,adminCreateProductColor,
  adminDetailsProduct,adminCreateProduct,
  adminGetProduct,adminRestoreProduct,
  adminDeleteProduct,adminProducts,
  adminUpdateProduct}