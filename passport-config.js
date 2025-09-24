const localStrategy=require('passport-local').Strategy;
const bcrypt=require('bcrypt');

function initialize(passport,getUserByEmail,getUserById){

    const authenticateUser=async(email,password,done)=>{
        console.log("authenticateUser()","passport:"+passport," \n email:"+email," \n password:"+password);
        const user =getUserByEmail(email);
        if (user==null) {
            return done(null,false,{message:'no user available'})
        }
        try {
           if(await bcrypt.compare(password,user.password)){
                console.log("await-> ",user)
                return done(null,user)
           }
        } catch (error) {
            console.log("error in");
            return done(error);
        }
    }

    passport.use(new localStrategy({usernameField:'email'},authenticateUser))
    passport.serializeUser((user,done)=> done(null,user.id))
    passport.deserializeUser((id,done)=> {
        return done(null,getUserById(id)
    )}
    )
}
module.exports={initialize}