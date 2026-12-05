const express = require('express')
 
let router = express.Router();
  
router.get('/register',(req,res)=>{
    res.render('registerForm')
 })
  
     
router.get('/login',(req,res)=>{
    res.render('loginForm')
 })


      
router.get('/dashboard',(req,res)=>{
    res.render('dashboard')
 })


 module.exports=router;