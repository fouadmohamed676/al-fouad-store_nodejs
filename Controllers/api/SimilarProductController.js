const db = require("../../models");

const similarApi=async function(req, res,next){
    const result= await db.SimilarProducts.findAll({where:{similarProductId:req.params.id},include:[db.Product]}); 
 
 if(result.length==0){
    res.status(500).json({
        success: false, 
        message: 'no result found' 
    })
 }else
 return res.status(200).json({
    success: true, 
    data:result 
 });
}
module.exports={similarApi}