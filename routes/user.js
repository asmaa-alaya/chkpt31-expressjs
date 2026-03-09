const express=require("express");
const userRouter=express.Router();

userRouter.get("/message",(req,res)=>res.send(
    "hello i am a new useer"
))

userRouter.get("/store",(req,res)=>{
    let date=new Date();
    let hour=date.getHours();
    let day=date.getDay();
    if (hour>8 && hour<18 && day>=1 && day<=5 ){
        res.render("open")
    }
    else {
        res.render("close")
    }
})

module.exports= userRouter;