let mongoose = require('mongoose')

let userModel = new mongoose.Schema({
        username:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true,
            unique:true
        },
        password:{
            type:String,
            required:true,
        },
        profileImage:{
            type:String
        },
        address:{
            type:String
        },
        userType:{
            type:String,
            enum:['user','admin'],
            default:'user'
        }
    },{
        timestamps:true
    }
)

module.exports=mongoose.model("users",userModel)
 