module.exports=(sequelize,DataTypes)=>{
    const Banners= sequelize.define("Banners",{
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
          },
        ProductId:{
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
Banners.associate=models=>{ 
    Banners.belongsTo(models.Product)
}
// end of model relationships
return Banners
}