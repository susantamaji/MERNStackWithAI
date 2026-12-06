const express=require("express")
const Redis=require("ioredis")
const app=express()
app.use(express.json())

const redis=new Redis("redis://localhost:6379")

const QUEUE_KEY="queue:email"

app.post("/email",async(req,res)=>{
    const job={
        to:req.body.to,
        subject:req.body.subject,
        text:req.body.body,
        created:new Date().toString()
    }
    await redis.lpush(QUEUE_KEY,JSON.stringify(job))
    res.json({
        message:job
    })
})

app.get("/email",async(req,res)=>{
    const newjob=await redis.rpop(QUEUE_KEY)
    if(!newjob){
        return res.json({
            message:"No Jobs in the queue"
        })
    }
    const job=JSON.parse(newjob)
    res.json({
        message:"Email Send",
        myjob:job
    })
})

app.listen(4500,()=>{
    console.log("Server is running on 4500 port...");
})