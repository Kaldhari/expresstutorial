const express = require("express")

const app = express()



const port = 5000


const firsthandler  = ((req,res,next)=>{
    if(10 < 20){
        next()
    }
})

const secondhandler = ((req,res,next)=>{
    if(10==10){
        next()
    }
})


app.get('/home', firsthandler, (req,res)=>{
     res.send("apple is red color")
})

app.get('/about',secondhandler, (req,res)=>{
    res.send("Hello I am about page")
})

app.get('/user/:id', (req, res) => {
    res.send("Hello, I am user " + req.params.id);
});



app.listen(5000,()=>{
    console.log("server is most sucessfully connected")
})