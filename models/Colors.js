module.exports=(sequelize,DataTypes)=>{
    const Colors= sequelize.define("Colors",{
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
          },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
    },status_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        defaultValue:0
    }

})
// model relationships
Colors.associate=models=>{ 
     
    Colors.belongsToMany(models.Product, { through: 'ProductColors' });

}
// end of model relationships
return Colors
}