const express=require("express")
const Redis=require("ioredis")

const app=express()
app.use(express.json())

const redis=new Redis("redis://localhost:6379")

app.get("/redis",async(req,res)=>{
    const reply=await redis.ping()
    res.json({
        message:"Redis Connected..",
        answer:reply
    })
})

function otpKey(phone){
    return `otp:${phone}`
}
app.post("/otp",async(req,res)=>{
    const {phone}=req.body
    const otp=Math.floor(1000+Math.random()*9000).toString()
    await redis.set(otpKey(phone),otp,"EX",30) // 60 sec
    res.json({
        message:"OTP send",
        myotp:otp
    })

})
app.post("/otp/verify",async(req,res)=>{
    const {phone,otp}=req.body
    const saveOtp=await redis.get(otpKey(phone))

    if(!saveOtp){
        return res.status(400).json({
            message:"OTP expire"
        })
    }
    if(saveOtp != otp){
        return res.status(400).json({
            message:"Invalid OTP"
        })
    }
    await redis.del(otpKey(phone))
    res.json({
        message:"OTP verifyed successfully"
    })
})



app.listen(4500,()=>{
    console.log("server is runing from 4500 port...");
})