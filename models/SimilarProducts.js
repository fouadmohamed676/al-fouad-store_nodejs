const db = require(".")

module.exports=(sequelize,DataTypes)=>{
const SimilarProducts=sequelize.define("SimilarProducts",{
    id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
    },
    ProductId:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    similarProductId:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    status_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        defaultValue:0
    }
})

// model relationships 

SimilarProducts.associate=models=>{ 
    SimilarProducts.belongsTo(models.Product);
}
// end of model relationships
return SimilarProducts
}