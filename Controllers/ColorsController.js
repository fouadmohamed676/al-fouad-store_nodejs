 const db = require('../models/index.js'); 

const createColor= async function(req, res, next) { 
    await db.Colors.create({
    name:req.body.name
   })
    .then((response)=>
        res.status(200).redirect('/'))
    .catch((err)=>res.status(400).send({
        success: false,
        message:'Oops Colors Created failed!',
        error:err
    }));
}
const Colors=async function(req, res,next){
    
       const url = res.statusCode; 
    const result=await db.Colors.findAll({order:[['id','DESC']]});    
    if(!result||result.length==0){
        
        return res.statusCode(200).render('colors/show',{result:result,url:url})
        } else {res.status(200).render('colors/show',{title: '',result:result}) }
}
 
const updateColor = async function(req, res,next){ 
    const result=await  db.Colors.update(req.body,{where:{id:req.params.id}});
    if(!result){ 
         res.status(404);
    url = res.statusCode;
    res.status(404).json({success: false, title: 'product not found'}
    ).catch(err =>{
        console.log(err);
    });
    }else{  
    const result2=await db.Colors.findAll({order:[['id','DESC']]});
    res.status(201);
    url = res.statusCode;
    res.render('colors/show', {title: 'product updated successful', url: url,result:result2});
 
    }
}
 
const restoreColor = async function(req, res,next){
      const result=await  db.Colors.update({
      status_id:0},{where:{id:req.params.id} });
    
    if(!result){
    res.status(404).json({ success: false, message: 'data not updated!'}).catch(err =>{
        console.log(err);
    });
    }else{ 
        res.status(200).redirect('back'); 
    }
}
 
const deleteColor = async function(req, res,next){
     const result=await db.Colors.update({status_id:1},{where:{id:req.params.id}});
    if(!result){
    res.status(404).json({ success: false,message: 'data not updated!'}).catch(err =>{
        console.log(err);
    });
    }else{ 
        res.status(200).redirect('back'); 
    }
}

const getColor=async function(req, res,next){
    const result=await db.Colors.findOne({where:{id:req.params.id}});
    res.status(200).render('colors/update',{status:201,result:result})
}
module.exports = {createColor,Colors,updateColor,getColor,deleteColor,restoreColor};