const getCurrentUser = require('../middleware/getCurrentUser.js');
const db = require('../models/index.js'); 

const getUsers=async function(req, res,next){
    const user=req.headers['authorization']||req.headers['Authorization']
    const user_id=getCurrentUser(user) 
        const users=await db.User.findAll({include:[db.Country, db.Profile, db.Order]});
        
    if(!user){
        res.status(200).json({
            success: true, 
            message: 'no users found' 
            })
    }
        res.status(200).json({
        success: true, 
        data:users 
        }) 
}
 
const getUsersById =async function(req, res,next){
    const user=req.headers['authorization']||req.headers['Authorization']
const user_id=getCurrentUser(user) 
    const result=await db.User.findOne({where:{id:user_id},include:[db.Country, db.Profile, db.Order]});
    
    if(!result){
        res.status(200).json({
        success: true, 
        message: 'no user found' 
        })
    }else
    res.status(200).json({
    success: true, 
    data:result 
    }) 
}
const updateUser = async function(req, res,next){
   await db.User.update({
    userName: req.body.userName,
    email: req.body.email
   },{where:{id:req.params.id}}).then((response)=>
        res.status(200).json({
            success: true, 
            message:"updated successfully"
        }))
    .catch((err)=>res.status(400).send(err));
}
module.exports={getUsers,getUsersById,updateUser}