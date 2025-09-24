const db = require('../models/index.js'); 
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

// api authorization
const register=async function(req, res, next) {
       if (email==null||password==null) {
            console.log('email or password is null');
            return Promise.reject({ 
                    code:401,
                    success:false,
                    msg:'email and password! is required'
            });
        }else if (email==''||password=='') {
            console.log('email or password is empty');
    return Promise.reject({ 
                    code:401,
                    success:false,
                    msg:'email or password! is empty'
            });
        }
     db.User.count({where:{email:req.body.email}}).then(doc=> {
        if (doc!=0) {
            res.status(500).json({
                success: false, 
                msg:"this Email is already registered"
            })
        } else{
            const privateKey ='knsnfdsnfjndskjfdsfbkjd797jbdsfbdsfbkdsbfkds'
            const token_= jwt.sign({email:req.body.email,userName:req.body.userName,role:"user"},privateKey,{
                expiresIn:'24h'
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
                    data:response}))
                .catch((err)=>res.status(400).send(err));
            })
        }
    }) 
}
const privateKey ='knsnfdsnfjndskjfdsfbkjd797jbdsfbdsfbkdsbfkds'
const login=(email,password)=>{ 
        console.log('user login : api/Authorization.js');
        if (email==null||password==null) {
            console.log('email or password is null');
            return Promise.reject({ 
                    code:401,
                    success:false,
                    msg:'email and password! is required'
            });
        }else if (email==''||password=='') {
            console.log('email or password is empty');
    return Promise.reject({ 
                    code:401,
                    success:false,
                    msg:'email or password! is empty'
            });
        }
    return new Promise((resolve, reject) => {
        db.User.findOne({where:{email:email}}).then(user=>{
            if (!user) { 
                reject({
                    code:401,
                    success:false,
                    token:'token',
                    msg:'invalid email and password!'
                });
            }else{
                bcrypt.compare(password,user.password).then(same=>{   
                    if (same){
                        let token= jwt.sign({user:{id:user.id,email:user.email,CountryId:user.CountryId}}
                            ,privateKey,{expiresIn:'5m'})
                        resolve({
                            code:200,
                            success:true,
                            token:token}); 
                    }else{
                    reject({
                    code:401,
                    success:false,
                    msg:'invalid email and password!'
                });
            }
        });
    }
  })
})
}
module.exports = {register,login}