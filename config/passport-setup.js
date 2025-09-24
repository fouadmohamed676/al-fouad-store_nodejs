const passport=require('passport');  
const localStrategy=require('passport-local').Strategy;

const adminRegister=async function(req, res, next) {
    db.User.count({where:{email:req.body.email}}).then(doc=> {
       if (doc!=0) {
         return done
           res.status(500).json({
               success: false, 
               msg:"this Email is already registered"})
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
               res.status(201).render('auth/login'))
               .catch((err)=>res.status(400).send(err));
           })
       }
   }) 
}
const privateKey ='knsnfdsnfjndskjfdsfbkjd797jbdsfbdsfbkdsbfkds'
const adminLogin=async function(req, res, next) {
  await db.User.findOne({where:{email:req.body.email}}).then(user=>{
        
   console.log('admin login ',req.body.email );
       if (!user) {
           res.status(401);
       }else{
           bcrypt.compare(req.body.password,user.password).then(same=>{   
               if (same){ 
                    jwt.sign({
                       User:{
                       id:user.id,
                       email:user.email,
                       userName:user.userName
                       }
                   },privateKey,{expiresIn:'1h'}) 

                      res.locals.user = user 
                      passport.authenticate('local');  
                     res.status(500).render('index');
               }else{
                   res.status(401).json({
                       success:false,
                       message:'invalid email and password!'});
               }
            })
       }
    
})
}

passport.use('local.login', new localStrategy( 
    function(email, password,done){
        console.log(' -> request: ',done);
   db.User.findOne({where:{email:email}}).then(user=>{
      
         if (!user) { 
            console.log('User not found');
         }else{
             bcrypt.compare(req.body.password,user.password).then(same=>{   
                 if (same){  
                     console.log('success ',user);

                 }else{
                     res.status(401).json({
                         success:false,
                         message:'invalid email and password!'});
                 }
              })
         }})
}))

passport.serializeUser(function(user, done) {
    console.log('serial new user', user);
    done(null, user.id);
  });
  
  passport.deserializeUser(function(id, done) {
   db.User.findById(id, function (err, user) {
      done(err, user);
    });
  });


  


module.exports = {adminLogin,adminRegister}