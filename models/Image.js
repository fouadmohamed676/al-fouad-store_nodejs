const db = require(".");
module.exports=(sequelize,DataTypes)=>{
const Image= sequelize.define("Image",{
    id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
      },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
        defaultValue:'no_image.jpg'
    },status_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        defaultValue:0
    }

})
// model relationships
 
// end of model relationships
return Image
}