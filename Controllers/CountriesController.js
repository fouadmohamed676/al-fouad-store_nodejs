const db = require('../models/index.js'); 
const createCountry=async function(req, res, next) {
  await db.Country.create(req.body)
    .then((response)=>res.status(201).json({
        success: true, 
        data:response 
    })).catch((err)=>res.status(400).send(err));  
}
const countries=async function(req, res,next){
       const result= await db.Country.findAll({include:[db.User]});
    if(result.length==0){
        res.status(200).json({
            success: true, 
            message: 'no result found' 
        })
    }else
    return res.status(200).json({
        success: true, 
        data:result 
    }) 
}
const updateCountry=async function(req, res,next){
   await db.Country.update(req.body,{where:{id:req.params.id}}).then((response)=>
        res.status(200).json({
            success: true, 
            msg:"updated successfully",
            response:req.body
        }))
    .catch((err)=>res.status(400).send(err));
}
const getCountry=async function(req, res,next){
    const result= await db.Country.findAll({where:{id:req.params.id},include:[db.User]});
    
    if(result.length==0){
        res.status(200).json({
            success: true, 
            message: 'no result found' 
            })
    }else
    return res.status(200).json({
        success: true, 
        data:result 
    }) 
}
module.exports ={createCountry,countries,updateCountry,getCountry};