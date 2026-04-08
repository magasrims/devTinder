const express = require("express");
const app = express();

app.use("/hello",(req,res)=>{
    res.send("hello")
})

app.use("/test",(req,res) =>{
    res.send("test")
})

app.listen(7777 , () =>{
    console.log("the server is listening to the port 7777")
})