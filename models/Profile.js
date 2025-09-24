 
module.exports=(sequelize,DataTypes)=>{
    const Profile= sequelize.define("Profile",{
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
          },
    firstName:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    lastName:{
        type:DataTypes.STRING,
        allowNull:false,
    },phone:{
        type:DataTypes.STRING,
        allowNull:false,
    },status_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        defaultValue:0
    }
    // ,image:{
    //     type:DataTypes.STRING,
    //     default:'images/no_image.jpg'
    // }
})
Profile.associate=models=>{
    Profile.belongsTo(models.User)
}
return Profile
}