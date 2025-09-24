const db = require(".")

module.exports=(sequelize,DataTypes)=>{
    const Order= sequelize.define("Order",{
    id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
    },
    quantity:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    totalPrice:{
        type:DataTypes.INTEGER,
        allowNull:false,
    } ,
    StatusId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:1,
        references: {
            model: db.Status, // 'Product' would also work
            key: 'id',
        }
    } ,
    ProductId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        references: {
            model: db.Product, // 'Product' would also work
            key: 'id',
          }
}})
// model relationships
Order.associate=models=>{
    Order.belongsTo(models.Product)
    Order.belongsTo(models.User) 
    Order.belongsTo(models.Status)  
}
// end of model relationships
return Order
}