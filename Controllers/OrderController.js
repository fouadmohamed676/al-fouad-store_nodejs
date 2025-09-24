const getCurrentUser = require('../middleware/getCurrentUser.js');
const db = require('../models/index.js'); 
 
const createOrder= async function(req, res, next) {
   await db.Order.create(req.body)
    .then((response)=>res.status(201).json({
        success: true, 
        data:response 
    }))
    .catch((err)=>res.status(400).send({
        response:{ 
        success: false,
        message:'Oops Product Created failed!',
        error: err.message
    }
    }));
}
const Orders=async function(req, res,next){
    console.log('get all user orders');
const user=req.headers['authorization']||req.headers['Authorization']
const user_id=getCurrentUser(user) 
   const result=await db.Order.findAll({where:{UserId:user_id},include:[db.Product,db.User]});
 
    if(!result||result.length==0){
        return res.status(404).json({response:{ 
            success: true, 
            message: 'Oops! no data found' }
            })
        }else
            {
            res.status(200).json({
                response:{ 
                success: true, 
                data:result
            }
        });
    }
}
const updateOrder = async function(req, res,next){
    
    const result=await  db.Order.update(req.body,{where:{id:req.params.id}});
    
    if(!result){
    res.status(404).json({
    success: false, 
    message: 'data not updated!' 
    }).catch(err =>{
        console.log(err);
    });
    }else{ 
        res.status(200).json({
            response:{ 
            success: true, 
            msg:'updated successfully'}
        }) 
    }
}

const getOrder=async function(req, res,next){
    console.log('get order by id:',req.params.id);
    if(req.params.id==null){
        return res.status(400).json({response:{ 
            success: false, 
            message: 'id is required'} 
        })
    }else if(req.params.id==''){
         res.status(400).json({response:{ 
            success: false, 
            message: 'id is empty'} 
        })}
   const result=await db.Order.findAll({where:{UserId:req.params.id},include:[db.User,db.Product]});
   if(!result||result.length==0){
    return res.status(404).json({response:{ 
        success: true, 
        message: 'Oops! no data found'} 
        })
    }else
        {
        res.status(200).json({
            response:{ 
        success: true, 
        data:result}
    })
    next();
}
}
module.exports ={createOrder,Orders,updateOrder,getOrder};