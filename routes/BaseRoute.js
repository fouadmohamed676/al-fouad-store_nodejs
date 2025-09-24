const express = require('express')
const app = express()
const productRoutes=require('./admin/adminProductRoutes');
const userRoutes = require('./userRoutes.js');
const productRoutes = require('./productRoutes.js');
const profileRoutes = require('./profileRoutes.js');
const adminProfileRoutes = require('./admin/adminProfileRoutes');
const OrderController= require('./orderRoutes.js');
const countryRouter= require('./CountryRoute.js');
const customerRoutes= require('./CustomerRoute.js');
const userAuthenticationRoutes=require('./admin/UserAuthenticationRoute.js');
const categoriesRoutes= require('./categoriesRoute');
const categoriesApiRoutes= require('./ApiRoutes/CategoriesRouteApi.js');
const similarApiRoutes= require('./ApiRoutes/SimilarProductsRoute.js');
const bannersRoutes= require('./bannesrRoute.js');
const colorsRoutes= require('./ColorsRoute.js');
const sizeRoutes= require('./SizeRoute.js');
const bannersApiRoute=require('./admin/BannersApiRoute.js'); 
const adminAuthRoute=require('./admin/AdminAuthenticationRoute.js');

const useR=app.use('/products',productRoutes) 
const userRoutes= app.use('/api/',userRoutes)
const categoriesApiRoutes= app.use('/api/categories',categoriesApiRoutes)
const similarApiRoutes= app.use('/api/similar',similarApiRoutes)
// const productRoutes= app.use('/api/',productRoutes)
const OrderController= app.use('/api/',OrderController)
const countryRouter= app.use('/api/',countryRouter)
const customerRoutes= app.use('/api/',customerRoutes)
const profileRoutes=app.use('/api',profileRoutes)  
const userAuthenticationRoutes= app.use('/api/',userAuthenticationRoutes) 
const adminProfileRoutes= app.use('/profiles',adminProfileRoutes) 
const categoriesRoutes= app.use('/categories',categoriesRoutes)
const colorsRoutes= app.use('/colors',colorsRoutes)
const sizeRoutes= app.use('/size',sizeRoutes)
// const bannersRoutes=app.use('/banners',bannersRoutes)
const bannersApiRoute= app.use('/api',bannersApiRoute)
const adminAuthRoute=app.use('/admin',adminAuthRoute)
module.exports={useR,userRoutes,categoriesApiRoutes,similarApiRoutes,productRoutes,OrderController,

    countryRouter,
    customerRoutes,
    profileRoutes,
    userAuthenticationRoutes,
    adminProfileRoutes,
    categoriesRoutes,
    colorsRoutes,
    sizeRoutes,
    bannersRoutes,
    bannersApiRoute,
    adminAuthRoute
}
 