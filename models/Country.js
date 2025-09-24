 module.exports=(sequelize,DataTypes)=>{
    const country= sequelize.define("country",{
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
          },
    name:{
        type:DataTypes.STRING,
        allowNull:false
        // validate: {
        //     customValidator(value) {
        //       if (value === null && this.age !== 10) {
        //         throw new Error("name can't be null unless age is 10");
        //       }
        //     },
        },
        nicename:{
        type:DataTypes.STRING,
        allowNull:false 
        },
        numcode:{
        type:DataTypes.INTEGER,
        allowNull:false 
        },
        phonecode:{
        type:DataTypes.INTEGER,
        allowNull:false 
        },
        iso3:{
        type:DataTypes.UUID,
        allowNull:false 
        },status_id:{
            type:DataTypes.INTEGER,
            allowNull:true,
            defaultValue:0
        }  

})
// model relationships
country.associate=models=>{ 
    country.hasMany(models.User)
}
// end of model relationships
return country
}