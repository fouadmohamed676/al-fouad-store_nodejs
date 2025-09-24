module.exports=(sequelize,DataTypes)=>{
    const SubCategories= sequelize.define("SubCategories",{
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
          },
           name:{
        type:DataTypes.STRING,
        allowNull:false,
        max: 50,
    },
        CategoryId:{
            type:DataTypes.INTEGER,
            allowNull:false,
            unique:true,
        },status_id:{
            type:DataTypes.INTEGER,
            allowNull:true,
            defaultValue:1
        }
})
// model relationships
SubCategories.associate=models=>{ 
    SubCategories.belongsTo(models.Categories)
}
// end of model relationships
return SubCategories
}