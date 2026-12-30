const mongoose = require("mongoose") ; 

let userSchema = new mongoose.Schema(
    {
        name:{
            type:String ,
            required:true , 
            trim:true
        } , 
        email:{
            type : String , 
            required:true , 
            unique:true , 
            lowercase:true , 
            trim:true ,
        } , 
        password:{
            type:String , 
            required:true
        }
    } , {timestamps:true}
)


let userModel = mongoose.model("User", userSchema) ; 
module.exports = userModel ;