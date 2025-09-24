const getCurrentUser = require('../middleware/getCurrentUser.js');
const db = require('../models/index.js'); 

const createProfile= async function(req, res, next) {
    const headers = req.headers['authorization']||req.headers['Authorization'];
    if (!headers) {
        res.status(401).json({
            success: false, 
            msg:"please provide authorization"
        })
    }
    const user= getCurrentUser(headers)  
   await db.Profile.create({
    firstName:req.body.firstName,
    lastName:req.body.lastName,
    phone:req.body.phone,
    UserId:user
   })
    .then((response)=>res.status(201).json({
        success: true, 
        data:response 
    }))
    .catch((err)=>res.status(400).send({
        success: false,
        message:'Oops Profile Created failed!',
        error:err
    }));
}
const Profiles=async function(req, res,next){
   const result=await db.Profile.findAll({include:[db.User]});
    
    if(!result||result.length==0){
        return res.status(404).json({
            success: true, 
            message: 'Oops! no data found' 
            })
        }else
            {
            res.status(200).json({
            success: true, 
            data:result
        })
    }
}

const viewProfiles=async function(req, res,next){
   const result=await db.Profile.findAll({include:[db.User]});
    
    if(!result||result.length==0){
        return res.status(404).json({
            success: true, 
            message: 'Oops! no data found' 
            })
        }else
            {
            res.status(200).json({
            success: true, 
            data:result
        })
    }
}
const updateProfile = async function(req, res,next){
    
    const result=await  db.Profile.update(req.body,{where:{id:req.params.id}});
    
    if(!result){
    res.status(404).json({
    success: false, 
    message: 'data not updated!' 
    }).catch(err =>{
        console.log(err);
    });
    }else{ 
        res.status(200).json({
            success: true, 
            msg:'updated successfully' 
        }) 
    }
}

const getProfile=async function(req, res,next){
   const result=await db.Profile.findAll({where:{UserId:req.params.id},include:[db.User,db.Product]});
   if(!result||result.length==0){
    return res.status(404).json({
        success: true, 
        message: 'Oops! no data found' 
        })
    }else
        {
        res.status(200).json({
        success: true, 
        data:result
    })
    next();
}
}
module.exports ={createProfile,Profiles,updateProfile,getProfile,viewProfiles};