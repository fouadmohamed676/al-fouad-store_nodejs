const db = require("../models");

 const createBanners=async function(req, res, next) {

  
 const ProductId=req.body.ProductId
 const data= await db.Banners.findAll({where:{ProductId:ProductId}});
  if (data.length <= 0) {  
  await db.Banners.create(req.body);
  
    var result= await db.Banners.findAll({include:[db.Product]});
    res.status(201).render('banners/show',{
      status:201,
      msg:'banner added successfully'
      ,result:result}); 
 }else{  
    var result=await db.Product.findAll(); 
    res.status(500).render('banners/create',{
      status:500,msg:'banner already exists',products:result}); 
 }
}
const banners=async function(req, res,next){
    const result= await db.Banners.findAll({include:[db.Product]});
    res.status(200).render('banners/show',{result:result,status:200});   
}
const updateBanner=async function(req, res,next){
   await db.Banners.update(req.body,{where:{id:req.params.id}});
    res.status(201).redirect('/'); 

}
const getBannerFk=async function(req, res,next){
    const result= await db.Banners.findAll({where:{id:req.params.id},include:[db.Product]});
    res.status(200).render('banners/show',{result: result}); 
}
const deleteBanner =async function(req, res,next){  
   
  const result= await db.Banners.update({
    status_id:0},
    {
      where:{id:req.params.id}
    })
   if (result) {  
     res.status(200).redirect('back');
  }
}
const restoreBanner =async function(req, res,next){  
   
  const result= await db.Banners.update(
    {status_id:1},
    {where:{id:req.params.id}})
   if (result) {res.status(200).redirect('back')};
}

module.exports ={restoreBanner,deleteBanner,createBanners,getBannerFk,banners,updateBanner};