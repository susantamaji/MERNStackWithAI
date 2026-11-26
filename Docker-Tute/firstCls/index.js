const express=require("express")
const app=express()

app.get("/",(req,res)=>{
    res.send("Hello_Home Page")
})
app.get("/about",(req,res)=>{
    res.send("Hello_About Page")
})
app.get("/contact",(req,res)=>{
    res.send("Hello_Contact Page")
})


app.listen(4500,()=>{
    console.log("Server is running on 4500 port");
    
})

// Dockerfile   only for one images
// docker-compose.yml   only for multiple images