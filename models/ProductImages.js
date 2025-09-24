const db = require(".");
module.exports=(sequelize,DataTypes)=>{
    const ProductImages= sequelize.define("ProductImages",{
      id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
        },
        image:{
            type:DataTypes.STRING,
            allowNull:false, 
            defaultValue:'no_image.jpg'
        }, 
        ProductId:{
            type:DataTypes.INTEGER,
            allowNull:false,
           
        },
        status_id:{
            type:DataTypes.INTEGER,
            allowNull:true,
            defaultValue:0
        }
    },
  { timestamps: true}) 
return ProductImages
}