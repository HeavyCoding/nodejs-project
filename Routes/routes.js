const express = require('express')
 const {registerForm,registerUser,loginForm,loginAuthUser,logout} = require('../App/Controllers/AuthController')
const {upload} = require('../middleware/upload')

let router = express.Router();
  
router.get('/',registerForm)
router.post('/register-user',upload.single('profileImage'),registerUser)

     
router.get('/login',(req,res)=>{
    res.render('loginForm')
 })


      
router.get('/dashboard',(req,res)=>{
    res.render('dashboard')
 })


 module.exports=router;