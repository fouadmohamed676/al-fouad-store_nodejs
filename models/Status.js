module.exports=(sequelize,DataTypes)=>{
const Status= sequelize.define("Status",{
    id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
      },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },status_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        defaultValue:0
    }
})
// model relationships
// Status.associate=models=>{ 
//     Status.hasOne(models.Product)
// }
// end of model relationships
return Status
}