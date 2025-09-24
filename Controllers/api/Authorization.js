// const db = require('../models/index.js'); 
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const db = require('../../models');
const userRegister=async function(req, res, next) {
     db.User.count({where:{email:req.body.email}}).then(doc=> {
        if (doc!=0) {
            console.log('this Email is already registered');
            res.status(500).json({
                success: false, 
                code:500,
                data:"this Email is already registered try another"})
                
        } else{
            const privateKey ='knsnfdsnfjndskjfdsfbkjd797jbdsfbdsfbkdsbfkds'
            const token_= jwt.sign({email:req.body.email,userName:req.body.userName,role:"user"},privateKey,{
                expiresIn:'2m'
            })
            bcrypt.hash(req.body.password,10).then(hashPassword=>{
                db.User.create({
                    userName:req.body.userName,
                    email:req.body.email,
                    password:hashPassword,
                    CountryId:req.body.CountryId,
                    token:token_
                }).then((response)=>
                res.status(201).json({
                    success:true,
                    code:201, 
                    data:response}))
                .catch((err)=>res.status(400).send(err));
            })
        }
    }) 
} 
 
const privateKey ='knsnfdsnfjndskjfdsfbkjd797jbdsfbdsfbkdsbfkds'
const userLogin=async function(req, res, next) {  
    try {  
    if (req.body.email!=null||req.body.password!=null) { 
    const email=req.body.email;
    const password=req.body.password;
    console.log('user login : Authorization.js');
        db.User.findOne({where:{email:email}
        }).then(user=>{
            if (!user){
                res.status(401).json({data:{
                    success:false,
                    token:'token',
                    message:'invalid email and password!'}});
            }else{
                bcrypt.compare(password,user.password).then(same=>{   
                    if (same){ 
                         jwt.sign({
                            user:{
                            id:user.id,
                            email:user.email,
                            LocalId:user.LocalId
                            }
                        },privateKey,{expiresIn:'1m'})  
                            res.status(200).json({
                                success:true,
                                code:200,
                                data:user
                            }) 
                            console.log('let us login');
                    }else{
                        res.status(401).json({
                            success:false,
                            message:'invalid email and password!'});
                    }
                 })
            }
    })
    } else {
            console.log('nun-found');
            res.status(203).json({
            success:false,
            message:'password & email required'});
        }
    } catch (error) {
       req.code(401).send({
        message:'pleas check data',
        error:error.message})
    }
}
         

         

module.exports = {userLogin,userRegister}


