const db = require(".")

module.exports=(sequelize,DataTypes)=>{
  const Customer= sequelize.define("Customer",{
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    name:{
      type: DataTypes.STRING(255),
      allowNull: false
    }, 
    phone:{
      type: DataTypes.STRING,
      allowNull: false
    },
    email:{
      type: DataTypes.STRING,
      allowNull: false
    },
    address:{
      type: DataTypes.STRING,
      allowNull: false
    }
})
// model relationships
Customer.associate=models=>{ 
  Customer.belongsTo(models.User)
//   Customer.hasMany(models.User,{
//       onDelete:"cascade"
// })
}
// end of model relationships
return Customer
}