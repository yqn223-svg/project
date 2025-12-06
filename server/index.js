import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import UserModel from './models/UserModel.js';
import PostModel from './models/PostModel.js';

import bcrypt from 'bcrypt';

let app=express();
app.use(cors());
app.use(express.json());

const conStr="mongodb+srv://admin:1234@cluster0.kbo8y4l.mongodb.net/Project?retryWrites=true&w=majority&appName=Cluster0";
mongoose.connect(conStr);

app.post("/login",async(req,res)=>{
    try{
        const user=await UserModel.findOne({email:req.body.email});
        if(!user)
            res.status(500).json({message:"User not found"});
        else{
            const pass_valid=await bcrypt.compare(req.body.password,user.password);
            if(pass_valid)
                res.status(200).json({user:user,message:"success"});
            else
                res.status(401).json({message:"Unauthorized user"});
        }
    }
    catch(error)
    {
        res.send(error);
    }
});

/*app.post("/register",async(req,res)=>{
    try{
        const user=await UserModel.findOne({email:req.body.email});
        if(user)
            res.status(500).json({message:"User already exists"});
        else{
            const hpass=await bcrypt.hash(req.body.password,10);
            const newuser=new UserModel({
                uname:req.body.uname,
                email:req.body.email,
                password:hpass,
                profilepic:req.body.profilepic
            });
            await newuser.save();
            res.send({message:"User Registered.."});
        }
        
    }
    catch(error){
        res.send(error);
    }
    app.post("/savePost",async(req,res)=>{
    try{
        const newpost=new UserModel({
                postMsg:req.body.postMsg,
                email:req.body.email,
                lat:req.body.lat,
                lng:req.body.lng
            });
            await newuser.save();
            res.send({message:"success"});
        
        
    }
    catch(error){
        res.send(error);
    }
});*/

app.listen(5000,()=>{
    console.log("Server started at 5000..");
})
