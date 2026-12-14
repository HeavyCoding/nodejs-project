const jwt = require('jsonwebtoken')


// exports.isAuth = (req,res,next)=>{
//     if(!req.session.userID){
//         return res.redirect('/login')
//     }
//     next()
// }


exports.isLogin = (req,res,next)=>{
      const token = req.cookies.authToken;
        if(!token){
              return next()
        }
    try{
       jwt.verify(token, process.env.JWT_SECRECT_KEY)
       return res.redirect('/dashboard')
    }catch(error){
       res.clearCookie('authToken');
       return next();
    }
}

exports.isAuth = (req,res,next)=>{
    try{
        const token = req.cookies.authToken;
        if(!token){
              return res.redirect('/login')
        }

        const decodeToken = jwt.verify(token, process.env.JWT_SECRECT_KEY)
        req.user=decodeToken;
        next();
    }catch(error){
       return res.clearCookie('authToken').redirect('/login')
    }
}


exports.refreshToken = (req,res,next)=>{
    try{
        const token = req.cookies.refreshToken;
        if(!token){
              return res.redirect('/login')
        }

       const decodeToken = jwt.verify(token, process.env.REFRESHJWT_SECRECT_KEY) 
       const authToken = jwt.sign(
            {userID: decodeToken._id},
            process.env.JWT_SECRECT_KEY,
            {expiresIn:'10s'} //1 day
        )
               
        res.cookie('authToken',authToken,{
            maxAge:24* 60 * 60 * 1000, //24 hours
            httpOnly:false
        })
        
       return  res.json({
            status:true,
            message:'Refresh token generated'
        })
    }catch(error){
       return res.clearCookie('authToken').clearCookie('refreshToken').redirect('/login')
    }
}
