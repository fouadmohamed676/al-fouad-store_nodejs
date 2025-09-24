 module.exports=(sequelize,DataTypes)=>{
    const User= sequelize.define("User",{
    id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
        },
    userName:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false,
        unique: true,
    },
    token:{
        type:DataTypes.STRING,
        allowNull:true,
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false,
    },status_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        defaultValue:0
    }
})
// model relationships
User.associate=models=>{
    User.belongsTo(models.country)
    User.hasOne(models.Profile)
  User.hasMany(models.Order)
}
// end of model relationships
return User
}