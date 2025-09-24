const db = require('../models/index.js'); 

const createSize= async function(req, res, next) { 
     
    await db.Size.create({
    name:req.body.name
   }).then((response)=>
        res.status(201).redirect('/'))
    .catch((err)=>res.status(400).send({
        success: false,
        message:'Oops Size Created failed!',
        error:err
    }));
}
const Size=async function(req, res,next){
   
    const result=await db.Size.findAll({order:[['id','DESC']]});
    
    if(!result||result.length==0){
           res.status(404).render('Size/show',{
            status:404,
            result:result
        })

        }else
            {
            res.status(200).render('Size/show',{status:202,result:result})
    }
}
 
const updateSize = async function(req, res,next){

    const result1=await db.Size.findAll({order:[['id','DESC']]});

    const result=await  db.Size.update(req.body,{where:{id:req.params.id}});
    
    if(!result){
    res.status(404).json({
    success: false, 
    status:202,
    message: 'data not updated!'
    }).catch(err =>{ 
          res.status(200).redirect('back'); 
    });
    }else{ 
        res.status(200).redirect('back');  
    }
}
const deleteSize = async function(req, res,next){
     const result=await  db.Size.update(req.body,{where:{id:req.params.id}});
    if(!result){
    res.status(404).json({
    success: false, 
    message: 'data not updated!' 
    }).catch(err =>{
        console.log(err);
    });
    }else{ 
        res.status(200).redirect('back'); 
    }
}
const getSize=async function(req, res,next){
    const result=await db.Size.findOne({where:{id:req.params.id}});
    res.status(200).render('Size/update',{result:result})
}
module.exports ={createSize,Size,updateSize,getSize};