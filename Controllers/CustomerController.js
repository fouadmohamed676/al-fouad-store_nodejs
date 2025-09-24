const getCurrentUser = require('../middleware/getCurrentUser.js');
 const db = require('../models/index.js'); 
 const createCustomer=async function(req, res, next) {
    
    const user=req.headers['authorization']||req.headers['Authorization']
    const user_id=getCurrentUser(user)
    await db.Customer.create({
    cus_name:req.body.cus_name,
    phone:req.body.phone,
    email:req.body.email,
    user_id:user_id
   }).then((response)=>res.status(201).send(response))
    .catch((err)=>res.status(400).send(err));
}

const Customers=async function(req, res,next){
const user=req.headers['authorization']||req.headers['Authorization']
const user_id=getCurrentUser(user)
const result=await db.Customer.findAll({where:{user_id:user_id}});
      if(!result||result.length==0){
    res.status(500).json({
        success: true, 
        message: 'no data found' 
        })
    }else
        res.status(200).json({
        success: true, 
        data:result
    })
}
const updateCustomer = async function(req, res,next){
    const customer_id= await db.Customer.findOne({where:{id:req.params.id}});
    if (customer_id) {
        await db.Customer.update(req.body,{where:{id:req.params.id}});
            res.status(200).json({
                success: true, 
                message:'updated successfully!'
            })
         
    }else{ 
    res.status(400).json({
        success: false, 
        message:'Oops!! customer not found'
        }) 
    } 
}

const getCustomer=async function(req, res,next){
    const result=await db.Customer.findOne({where:{id:req.params.id},include:[db.User]});
        if(!result){
            res.status(200).json({
                success: true, 
                message: 'no data found' 
                })
            }else 
                res.status(200).json({
                success: true, 
                data:result
            })

}

module.exports ={createCustomer,Customers,updateCustomer,getCustomer};