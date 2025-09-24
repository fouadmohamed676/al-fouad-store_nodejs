const db = require('../../models/index')
const myProfiles=async function(req, res,next){
    const result=await db.Profile.findAll({include:[db.User],limit:5});
 
     if(!result||result.length==0){
         return res.status(404).render({
             success: true, 
             message: 'Oops! no data found' 
         })
     }else
         {
         res.status(200).render('profiles/show', { profile: result })
      }
}


const createUserProfile= async function(req, res, next) {
   const result= await db.Profile.create({
    firstName:req.body.firstName,
    lastName:req.body.lastName,
    phone:req.body.phone,
    UserId:1
   });
   if (result) {
   res.status(201).redirect('/'); 
    } 
}

const adminGetProfile = async function(req, res,next){ 
    const result=await  db.Profile.findOne(req.body,{where:{id:req.params.id}});
     if (result){ 
        res.status(200).render('profiles/update.ejs',{result:result});
    }  
}

const adminUpdateProfile = async function(req, res,next){ 
    // const result=await db.Profile.update(req.body,{where:{id:req.params.id}});
    console.log("result: " + JSON.stringify(req.body));

    // if (result) { 9
    //     res.status(200).send(result);
    //         // res.status(201).render('/profile/profiles_update',{result:result});
    //      }  
}

module.exports ={myProfiles,createUserProfile,adminGetProfile,adminUpdateProfile}