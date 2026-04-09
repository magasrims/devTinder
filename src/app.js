const express = require("express");
const app = express();

// app.use("/hello",(req,res)=>{
//     res.send("hello")
// })

// app.use("/test",(req,res) =>{
//     res.send("test")
// })

app.get("/user",(req,res) =>{
    console.log(req.query)
    res.send({name:"ms", age: 10})
})

app.post("/test/:name/:nameID", (req,res) =>{
    console.log(req.params)
    res.send({name:"ms", age: 10})
})

app.delete("/delete",(req,res) =>{
    res.send("User deleted sucessfully")
})


app.listen(7777 , () =>{
    console.log("the server is listening to the port 7777")
})