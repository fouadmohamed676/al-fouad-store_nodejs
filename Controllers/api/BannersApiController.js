const db = require("../../models");

const bannersApi=async function(req, res,next){
    const result= await db.Banners.findAll({where:{status_id:1} ,include:[db.Product], attributes: ['id','status_id','createdAt'] ,order:[['id','DESC']],
  
   }); 
  if(result.length==0){
    res.status(500).json({
        success: true, 
        message: 'no data found'}) 
    
 }else
 return res.status(200).json({
    success: true, 
    data:result
 }) 
}
const bannerId= async function (req,res,next) {
    
  try {
   
   const headers = req.headers['authorization']||req.headers['Authorization'];
   
   if (headers) {
      getCurrentUser(headers);
      const result= await db.Banners.findOne({where:[{id:req.params.id},{status_id:1}],include:[db.Product]});
       
  if(result==null){
    res.status(500).json({
        success: true, 
        message: 'oOPs.. not found'})
 }else 
 return res.status(200).json({
    success: true, 
    data:result
 });
}else{
   return  res.status(401).json({
        success: false, 
        message:  'token required..'
      });
}
  } catch (error) { 
    
   return res.status(401).json({
        success: false, 
        message:  'please login first'});
         
  }
}
module.exports={bannersApi,bannerId}