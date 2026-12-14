
const articleModel = require('../Models/article.model')
const asyncHandler = require('express-async-handler')


let articleFetch = asyncHandler(async (req,res)=>{
        const article= await articleModel.find()
        return res.render('dashboard',{
            articles:article
        })
 })

let articleCreate = async (req,res)=>{
   try{
 
    req.body.image = req.file ? req.file.filename : null
    const article= await articleModel.create(req.body)
        res.status(201).json({
            success:true,
            data:article
        })
    }catch(error){
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
 }

let articleUpdate = async (req,res)=>{
   try{
        const articleID =  req.params.id;
        const article= await articleModel.findOne({_id:articleID})
       
        if(!article){
         res.status(404).json({
                success:true,
                 message:"Article not found"
            })
        }else{
        const article= await articleModel.updateOne({_id:articleID},{$set:req.body})

        res.status(200).json({
                success:true,
                 message:"Article updated success"
            })
        }
    }catch(error){
            res.status(400).json({
                success:false,
                message:error.message
            })
        }
 }

 let articleDelete = async (req,res)=>{
   try{
        const articleID =  req.params.id;
        const article= await articleModel.deleteOne({_id:articleID})
        res.status(200).json({
                success:true,
                 message:"Article deleted success"
            })
        res.status(300).json({
            "name":shubham
        })
    }catch(error){
            res.status(400).json({
                success:false,
                message:error.message
            })
        }
 }

 module.exports={articleFetch,articleCreate,articleUpdate,articleDelete}