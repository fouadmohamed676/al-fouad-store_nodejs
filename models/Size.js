module.exports=(sequelize,DataTypes)=>{
    const Size= sequelize.define("Size",{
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
Size.associate=models=>{  
    Size.belongsToMany(models.Product,{ through: 'ProductSize' });
}
// end of model relationships
return Size
}