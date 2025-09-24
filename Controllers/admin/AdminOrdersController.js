const db = require("../../models")
const createOrder=async function(req, res, next) {  
    const ProductId=req.body.ProductId; 
    const quantity=req.body.quantity;
    const product=await db.Product.findOne({where:{id:ProductId}});
    const total=product.price*quantity 
      const data= await db.Order.create({
        UserId:req.body.UserId,
        ProductId:ProductId,
        totalPrice:total,
        quantity:quantity
      })
if(data){
    const result=await db.Order.findAll({include:[db.User,db.Product,db.Status]})
    res.status(201).render('orders/show',{  
        result:result});
} 
}
const orders=async function(req, res,next){
  const result=await db.Order.findAll({include:[db.User,db.Product,db.Status]})
  
    if(!result||result.length==0){
        res.status(500).render('orders/show',{
            message: 'Product not found',
            result:result
        })
        }else 
          res.status(200).render('orders/show',{  
          result:result
    })
    
}

const updateProduct = async function(req, res,next){
  await db.Product.update(req.body,{where:{id:req.params.id}}
  ).then(
    (response)=>
        res.status(200).json({
            success: true, 
            message:'updated successfully'
        }
)).catch((err)=>res.status(400).send(err))
}
const getProduct=async function(req, res,next){
    const result=await db.Product.findAll({where:{CategoryId:req.params.id},include:[db.Categories,{model:db.Colors,
        attributes: ["name"],
        through: {
          attributes: ["ProductId", "ColorId"],
          
        }
      },
      {model:db.Size, attributes: ["name"],
        through: {
          attributes: ["ProductId", "SizeId"],
        
        }}
    
    ]});
        if(!result){
            res.status(404).json({
                success: false, 
                message: 'no data found' 
                })
            }else
                res.status(200).json({
                success: true, 
                data:result 
            })
}
const getProductFk=async function(req, res,next){
    const result=await db.Product.findOne({where:{id:req.params.id},include:[db.Categories,{model:db.Colors,
        attributes: ["name"],
        through: {
          attributes: ["ProductId", "ColorId"],
          
        }
      },
      {model:db.Size, attributes: ["name"],
        through: {
          attributes: ["ProductId", "SizeId"],
        
        }}
    
    ]});
        if(!result){
            res.status(404).json({
                success: false, 
                message: 'no data found' 
                })
            }else
                res.status(200).json({
                success: true, 
                data:result 
            })
}
module.exports ={createOrder,orders,updateProduct,getProduct,getProductFk}