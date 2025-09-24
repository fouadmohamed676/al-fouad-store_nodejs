const getCurrentUser = require('../middleware/getCurrentUser.js');
const db = require('../models/index.js'); 
 
const createProduct=async function(req, res, next) { 
    const headers = req.headers['authorization']||req.headers['Authorization'];
    getCurrentUser(headers)  
   await db.Product.create({
    price:req.body.price,
    description:req.body.description,
    image:req.file.filename,
    name:req.body.name,
    CategoryId:req.body.CategoryId}).then(
      (response)=>
      res.status(201).send(response)
  )
    .catch((err)=>
      res.status(400).send(err)
  )
}
const myProductImages= async function(req, res,next){

  

  const headers = req.headers['authorization']||req.headers['Authorization'];
   if (headers) {
      getCurrentUser(headers) 
      console.log('headers');
  }else{
    return console.log('no headers found');
    next();
  } 
  const result=await db.ProductImages.findAll({where:{ProductId:req.params.id,status_id:0},attributes: ["id","image","status_id"]},{order:[['id','DESC']]}); 
  
      try {    
        console.log('images count: ',result.length);
  if(!result||result.length==0){ 
        res.status(404).json({
          success: false, 
          message:'product or image not found'
        })
      }else{ 
       return res.status(200).json({
          success: true, 
          data:result
        })
      } 
      } catch (error) {
        res.status(400).send(error)
      }
}
const products=async function(req, res,next){
  try { 
  const headers = req.headers['authorization']||req.headers['Authorization'];
  getCurrentUser(headers) 
  const result=await db.Product.findAll({order:[['id','DESC']],
    where:{status_id:1},include:[db.Categories,{model:db.Colors,
    attributes: ["name"],
    through: {attributes: ["ProductId", "ColorId"]}},
  {model:db.Size, attributes: ["name"],
    through: {attributes: ["ProductId", "SizeId"]}}
  ]}); 
      if(!result||result.length==0){
    res.status(200).json({ 
        success: true, 
        message: 'no data found'})
    }else
        res.status(200).json({
        success: true, 
        data:result
      })
    } catch (error) {
      res.status(400).send(error) 
    }
}
const updateProduct = async function(req, res,next){
  
  const headers = req.headers['authorization']||req.headers['Authorization'];
  getCurrentUser(headers) 
try {
  
  await db.Product.update(req.body,{where:{id:req.params.id}}
  ).then((response)=>
        res.status(200).json({
            success: true, 
            message:'updated successfully'}
)).catch((err)=>res.status(400).send(err))

} catch (error) {
  res.status(401).send(error)
}
}
const getProduct=async function(req, res,next){
 try {
  
  const headers = req.headers['authorization']||req.headers['Authorization'];
  getCurrentUser(headers) 
  const images= await db.ProductImages.findAll({where:{ProductId:req.params.id}},{order:[['id','DESC']]}); 
      
  const result=await db.Product.findOne({where:{id:req.params.id},include:[db.Categories,{model:db.Colors,
      attributes: ["name"],
      through: {attributes:["ProductId","ColorId"]}
    },
    {model:db.Size, attributes: ["name"],
      through: {attributes:["ProductId","SizeId"]}
    }
  ]}); 

      if(!result){
          res.status(404).json({
              success: false, 
              message: 'no data found' 
              })
          }else
              {
              res.status(200).json({
              success:true, 
              data:result,
              images:images
            })
          } 

   
 } catch (error) {
  return res.status(500).json({ 
    success:false,
    message: 'login required',
    error:error.message})
  
 }
}
const getProductFk=async function(req, res,next){
   
  console.log('getProduct FK',req.params.id);

  try {
      const headers = req.headers['authorization']||req.headers['Authorization'];
       getCurrentUser(headers) 
    const images = await db.ProductImages.findAll({where:{ProductId:req.params.id}},{order:[['id','DESC']]}); 
    const result = await db.Product.findOne({where:{id:req.params.id},
      
      
  attributes: {
    include: [
      [
        // Note the wrapping parentheses in the call below!
        sequelize.literal(`(
                   SELECT
    *,
    (
        SELECT COUNT(*)
        FROM productimage AS productimages
        WHERE
            productimages.ProductId = products.id
          
    ) AS  
FROM productimages AS productimage
                )`)
      ],
    ],
  },
      include:[
        db.Categories,
        {model:db.Colors,
        attributes: ["name"], 
        through: {attributes: ["ProductId", "ColorId"]}
      },
      { 
        model:db.Size,
        attributes: ["name"],
        through: {attributes: ["ProductId","SizeId"]}
      } 
    ]},{order:[['id','DESC']]});
    if(!result){
        res.status(500).json({
            success: false, 
            message: 'no data found'})
        }else
            res.status(200).json({
            success:true, 
            data:result
          })

  } catch (error) {
    
  return res.status(401).json({ 
    success:false,
    message: 'login required'})
  }
}
module.exports ={createProduct,products,updateProduct,getProduct,getProductFk,myProductImages}