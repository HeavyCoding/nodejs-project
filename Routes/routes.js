const express = require('express')
 const {registerForm,registerUser,loginAuthUser,logout} = require('../App/Controllers/AuthController')
 const {articleFetch,articleCreate,articleUpdate,articleDelete} = require('../App/Controllers/ArticleController')
 const {upload} = require('../middleware/upload')
const {isAuth,isLogin,refreshToken} = require('../middleware/auth')
const {authRole} = require('../middleware/roles')
let router = express.Router();
  
router.get('/',registerForm)
router.post('/register-user',upload.single('profileImage'),registerUser)

     
router.get('/login',isLogin,(req,res)=>{
    res.render('loginForm')
 })

 
 router.post('/login',loginAuthUser)
 router.get('/refresh-token',refreshToken)

 router.post('/add-article',isAuth,upload.single('image'),authRole('user','admin'),articleCreate)
   
 router.get('/logout',logout)   
 router.get('/dashboard',isAuth,authRole('user','admin'),(req,res)=>{
    res.render('dashboard',{user:req.user})
 })


 module.exports=router;