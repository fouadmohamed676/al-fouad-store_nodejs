const db = require("../../models");

const categories=async function(req, res,next){
    try {
        
       const result= await db.Categories.findAll({where:{status_id:1}},{include:[db.Product],attributes: ['id','name']});
       if(!result||result.length==0){
        res.status(500).json({
            message: 'failed to find categories',
            status:fail 
        })
        }else
            res.status(200).json({
                status:'success',
                data:result}); 
    } catch (error) {
        console.log('error:',error.message);
       return res.status(500).json({
            message: 'failed to find categories',
            status:fail 
        })
    }
}
const getCategory=async function(req, res,next){
    const result= await db.Categories.findAll({where:{status_id:1 ,attributes: { exclude: ['status_id','createdAt','updatedAt']}}});
    
    if(!result||result.length==0){
        res.status(200).json({
            status: 'fail', 
            message: 'categories not found'
        });
        }else
        res.status(200).json({
            status: 'success',
            data:result
        }); 
}
const getProductCategory=async function(req, res,next){ 
    console.log('get product by category id:',req.params.id);
      const result=await db.Product.findAll({where:{CategoryId:req.params.id}, attributes: { exclude: ['status_id','createdAt','updatedAt','CategoryId'] }
         
      });
           if(!result){
              res.status(404).json({
                  success: false, 
                  message: 'no data found' 
                  })
              }else
                  { 
                 return res.status(200).json({
                  success:true, 
                  data:result
                }) 
              } 
    
}
 
module.exports ={getCategory,categories,getProductCategory};