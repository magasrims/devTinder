const express = require("express");
const app = express();

app.use("/login",(req,res) =>{
    const name = "admin";
    const password = "adminnn@";
    if(name === "admin" && password=== "admin@"){
        res.send("User login successfully")
    }
    else{
        res.send("login failed")
    }
})

app.listen(7777 , () =>{
    console.log("the server is listening to the port 7777")
})