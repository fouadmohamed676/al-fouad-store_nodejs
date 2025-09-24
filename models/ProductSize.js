 
  const db = require(".");

module.exports=(sequelize,DataTypes)=>{
    const ProductSize= sequelize.define("ProductSize",{
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
      },status_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        defaultValue:0
    } 
})
// model relationships
    ProductSize.associate=models=>{ 
    // ProductSize.belongsToMany(models.Product, { through: ProductSize });
    // ProductSize.belongsToMany(models.Size, { through: ProductSize });
}
// end of model relationships
return ProductSize
}