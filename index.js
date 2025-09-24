const express = require('express')
const app = express()
const db = require('./models/index.js')
const port = 5000; 
const path = require('path');
const rootDir = require('./utils/path.js');
const passport=require('passport');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const flash = require('connect-flash'); 
const cors= require('cors');
const reload=require('reload');
const userRoutes = require('./routes/userRoutes.js');
const productRoutes = require('./routes/productRoutes.js');
const profileRoutes = require('./routes/profileRoutes.js');
const adminProfileRoutes = require('./routes/admin/adminProfileRoutes');
const OrderController= require('./routes/orderRoutes.js');
const countryRouter= require('./routes/CountryRoute.js');
const customerRoutes= require('./routes/CustomerRoute.js');
const userAuthenticationRoutes=require('./routes/admin/UserAuthenticationRoute.js');
const adminProductRoutes= require('./routes/admin/adminProductRoutes.js');
const categoriesRoutes= require('./routes/categoriesRoute');
const categoriesApiRoutes= require('./routes/ApiRoutes/CategoriesRouteApi.js');
const similarApiRoutes= require('./routes/ApiRoutes/SimilarProductsRoute.js');
const bannersRoutes= require('./routes/bannesrRoute.js');
const colorsRoutes= require('./routes/ColorsRoute.js');
const sizeRoutes= require('./routes/SizeRoute.js');
const bannersApiRoute=require('./routes/admin/BannersApiRoute.js'); 
const adminAuthRoute=require('./routes/admin/AdminAuthenticationRoute.js');
const adminOrdersRoute=require('./routes/admin/AdminOdersRoute.js');
const { env } = require('process');
const getUser = require('./middleware/getUser.js');
// app.use(cookieParser());
// app.use(require('cookie-parser')()); 
app.use(require('body-parser').urlencoded({ extended: true }));
app.use(require('express-session')({ secret: 'keyboard cat', resave: true, saveUninitialized: true }));
app.set('view engine', 'ejs');
app.set('views','views');
app.use(cors());
app.use(express.static(path.join(rootDir, 'public')));
app.use('/css',express.static(path.join(rootDir,'node_modules','bootstrap','dist','css')));
reload(app); 
app.use(express.urlencoded({extended:true}));
app.use(express.json()); 
app.use('/images',express.static(path.join(__dirname ,'images')));
app.use('/api/',userRoutes);
app.use('/api/',categoriesApiRoutes);
app.use('/api/similar',similarApiRoutes);
app.use('/api/',productRoutes);
app.use('/api/',OrderController);
app.use('/api/',countryRouter);
app.use('/api/',customerRoutes);
app.use('/api',profileRoutes);
app.use('/api/',userAuthenticationRoutes);
app.use('/api',bannersApiRoute);
var sessionCheck = ((req, res,next) => {
    if(req.session.user && req.cookies.user_sid){
        req.redirect('index');
    }
    next();
 })
app.use('/profiles',adminProfileRoutes);
app.use('/products',adminProductRoutes)
app.use('/orders',adminOrdersRoute)
app.use('/categories',categoriesRoutes) 
app.use('/colors',colorsRoutes)
app.use('/size',sizeRoutes)
app.use('/banners',bannersRoutes)
app.use('/admin',adminAuthRoute) 


// const options = {
// 	host: 'localhost',
// 	port: 3306,
// 	user: 'root',
// 	password: null,
// 	database: 'nodejs_test'
// }; 
// console.log('option:', options);

// const sessionStore = new MySQLStore(options);


// app.use(session({  
// 	secret: 'keyboard cat',
// 	resave: false,
// 	saveUninitialized: true,
// 	store: sessionStore,
//     cookie:{
//         maxAge:1000*60*60*24
//     } 
// }));

// console.log('Session store', sessionStore);
//  app.use((req, res,next) => {
//     if(req.session.authorized && req.cookies.user_sid){
//         req.redirect('index');
//     }
//     next();
//  })

app.get('/' ,(req , res,next)=>{ 
    // if (!req.session.userinfo) {   
    //      res.status(403).render('auth/login');     
    // } else
   res.render('index');
}); 
app.use((req , res,next)=>{ 
   res.render('error404.ejs');
   next();
});    
    // app.get('*',(req, res, next)=>{ 
    //     if (!req.session.user) {  
    //         res.status(403).render('auth/login');     
    //    } else
    //     next();
    // });



db.sequelize.sync().then(()=>{
    app.listen(port, () => {
        console.log(`port connected : ${port}!`)
        }) 
        }).catch((err) =>{
    console.log('port error connecting', err);
    process.exit(0);
}); 

