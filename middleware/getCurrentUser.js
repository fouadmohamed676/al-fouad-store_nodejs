const jwt=require('jsonwebtoken');
module.exports = getCurrentUser=(token)=>{ 
    try {

    const savedToken=token.split(' ')[1];  
    const privateKey ='knsnfdsnfjndskjfdsfbkjd797jbdsfbdsfbkdsbfkds'
    const decodeUser=jwt.verify(savedToken,privateKey) 
    const user_id=decodeUser.user.id 
    return user_id 
    } catch (error) {
        console.error('Error in getCurrentUser:', error);
        return null; // Return null or handle the error as needed
        
    }
}