const db = require(".");

module.exports=(sequelize,DataTypes)=>{
    const ProductColors= sequelize.define("ProductColors",{
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
      } ,
       ColorId:{
              type:DataTypes.INTEGER,
              allowNull:false,
              defaultValue:1,
              unique: true,
              references: {
                  model: db.Colors, // 'Product' would also work
                  key: 'id',
                }
          },
        ProductId:{
              type:DataTypes.INTEGER,
              allowNull:false,
              defaultValue:1,
              references: {
                  model: db.Product, // 'Product' would also work
                  key: 'id',
                }
          }
    })
     
// model relationships
    ProductColors.associate=models=>{ 
    // ProductColors.belongsToMany(models.Product, { through: ProductColors });
    // ProductColors.belongsToMany(models.Colors, { through: ProductColors });
}
// end of model relationships ColorId
return ProductColors
}