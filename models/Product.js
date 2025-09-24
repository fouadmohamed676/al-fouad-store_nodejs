module.exports=(sequelize,DataTypes)=>{
    const Product= sequelize.define("Product",{
    id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
        max: 50,
    },
    price:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    description:{
        type:DataTypes.STRING,
        allowNull:false,
        max:300
    },
    image:{
        type:DataTypes.STRING,
        allowNull:true,
        defaultValue:'no_image.jpg'
    },
    status_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        defaultValue:1
    }
})
Product.associate=models=>{
    Product.hasMany(models.SimilarProducts,{foreignKey:'similarProductId',as:'similarProducts'});  
    Product.belongsTo(models.Categories);  
    Product.belongsToMany(models.Colors, { through: 'ProductColors'});
    Product.belongsToMany(models.Size, { through: 'ProductSize' }); 
}
return Product
}