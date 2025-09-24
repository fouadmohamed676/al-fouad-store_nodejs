module.exports=(sequelize,DataTypes)=>{
    const Categories= sequelize.define("Categories",{
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
          },
    name:{
        type:DataTypes.STRING(150),
        allowNull:false,
    },status_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        defaultValue:0
    } 
})
// model relationships
Categories.associate=models=>{ 
    Categories.hasMany(models.Product);
}
Categories.associate=models=>{ 
    Categories.hasMany(models.SubCategories);
}
// end of model relationships
return Categories
}