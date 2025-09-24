const db = require("../models");

 const createCategory=async function(req, res, next) { 
try {
    
            await db.Categories.create(req.body);
            
            const result=await db.Categories.findAll();
            
            const url = 201;  
            res.status(201).render('categories/show',
                {result:result,title: 'Category created successful', url: url})
} catch (error) {
     return res.status(500).send(error.message);
}


            
   
}
const categories=async function(req, res,next){
       const result= await db.Categories.findAll();
       if(!result||result.length==0){
        res.status(500).render('categories/show',{
            result:result,
            status:200,
            message: 'categories not found'
        })}else
        {
             const url = res.statusCode; 
            res.status(200).render('categories/show',{  
            url: url,
            result:result,
            status:200}) }
}
const updateCategory=async function(req, res,next){ 
   await db.Categories.update(req.body,{where:{id:req.params.id}}).then((response)=>
        res.status(201).redirect('back'))
    .catch((err)=>res.status(400).send(err));
}
const getCategory=async function(req, res,next){
    const result= await db.Categories.findOne({where:{id:req.params.id}});
    
    if(!result||result.length==0){
        res.status(500).render('categories/show',{
           message: 'categories not found'
        })
        }else
            res.status(200).render('categories/update',{  
            result:result
        })
}


const restoreCategory = async function(req, res,next){
      const result=await  db.Categories.update({
      status_id:1},{where:{id:req.params.id} });
    
    if(!result){
    res.status(404).json({ success: false, message: 'data not updated!'}).catch(err =>{
        console.log(err);
    });
    }else{ 
        res.status(200).redirect('back'); 
    }
}
 
const deleteCategory = async function(req, res,next){
     const result=await db.Categories.update({status_id:0},{where:{id:req.params.id}});
    if(!result){
    res.status(404).json({ success: false,message: 'data not updated!'}).catch(err =>{
        console.log(err);
    });
    }else{ 
        res.status(404).redirect('back'); 
    }
}


const categoriesFilter=async function(req, res,next){
    const result= await db.Categories.findAll(); 
    return result
}
const getProductByCategory=async function(req, res,next){
    const result= await db.Product.findAll({where:{CategoryId:req.params.id}});
    
    if(!result||result.length==0){
        res.status(500).render('categories/products',{
            result:result,
            status:200,
            message: 'product not found'
        })}else
            res.status(200).render('categories/products',{  
            result:result,
            status:200})
}
module.exports ={createCategory,getCategory,updateCategory,categories,
    restoreCategory,deleteCategory
    ,categoriesFilter,getProductByCategory};