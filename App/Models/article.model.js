let mongoose = require('mongoose')

let articleModel = new mongoose.Schema({
        title:{
            type:String,
            required:true
        },
        description:{
            type:String,
            required:true
        },
        image:{
            type:String
        },
        userID:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'users'
        }
    },{
        timestamps:true
    }
)
 
module.exports=mongoose.model("articles",articleModel)
 