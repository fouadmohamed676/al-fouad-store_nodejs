const jwt=require('jsonwebtoken');

const authData =(req,res,next)=>{
    try {
        
        const headers = req.headers['authorization']||req.headers['Authorization'];
    if (!headers) {
        res.status(401).json({
            response:{ 
            success: false, 
            msg:"token required"
        }
        })
    }else{ 
    const myToken=headers.split(' ')[1]; 
    const privateKey ='knsnfdsnfjndskjfdsfbkjd797jbdsfbdsfbkdsbfkds'
    try {
    jwt.verify(myToken,privateKey)  
    next();
    }catch(error){
            res.status(401).json({
            response:{ 
            success: false, 
            msg:"session expired",
            error:error.message
        }});
        }  
    } 

    } catch (error) {
         res.status(403).json({
            response:{ 
            success: false, 
            msg:"fail try again",
            error:error.message}
        });
    }
}
module.exports=authData