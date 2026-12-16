const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const userModel = require('../Models/user.model')

const { name } = require('ejs')

exports.registerForm = (req,res)=>{
    res.render('registerForm')
}
  
exports.registerUser = async(req,res)=>{
    try{
        
    
        req.body.password = await bcrypt.hash(req.body.password,12) 
        req.body.profileImage = req.file ? req.file.filename : null
       //  req.body.profile = req.files.map(file=>file.filename)       
       // req.body.profileImage = req.files.profileImage ? req.files.profileImage[0].filename : null
        await userModel.create(req.body)
           res.redirect('/login')
       }catch(error){
           res.status(400).json({
               success:false,
               message:error.message
           })
       }
}
 
exports.loginAuthUser = async(req,res)=>{
    try{
        const {email,password} = req.body;
        const user = await userModel.findOne({email})
        if(!user){
            return res.status(401,res.send("Invalid user"))
        }

        const isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
              return res.status(401,res.send("Invalid email or password"))
        }

       // req.session.userID = user._id;
        const token = jwt.sign(
            {userID: user._id,userType: user.userType,username:user.username,email:user.email,address:user.address,profileImage:user.profileImage},
            process.env.JWT_SECRECT_KEY,
            {expiresIn:'1d'} //1 day
        )
        
        res.cookie('authToken',token,{
             maxAge:24* 60 * 60 * 1000, //24 hours
             httpOnly:false
        })

        const refreshToken = jwt.sign(
            {userID: user._id,userType: user.userType,username:user.username,email:user.email,address:user.address,profileImage:user.profileImage},
            process.env.REFRESHJWT_SECRECT_KEY,
            {expiresIn:'7d'} //7 days
        )
        
        res.cookie('refreshToken',refreshToken,{
             maxAge:7 * 24 * 60 * 60 * 1000, //7 days
             httpOnly:false
        })

        const userData = {userData:user};

        res.redirect('/dashboard')
    }catch(error){
           res.status(400).json({
               success:false,
               message:error.message
           })
       }
}


exports.logout = (req,res)=>{
     res.clearCookie('authToken')
     res.clearCookie('refreshToken')
     return res.redirect('/login')
    // req.session.destroy((error)=>{
    //     if(error){
    //         return res.status(500).send('Logout failed')
    //     }

       
    // })
}