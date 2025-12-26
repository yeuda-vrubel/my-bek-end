 const express = require("express")
const app = express()
require("dotenv").config()

app.use(express.json())
const fs = require("fs")
const path = require ("path")
const productsPath = path.join(__dirname, "data", "products.json")
const adminsPath = path.join(__dirname, "data", "admins.json")
const bcrypt = require("bcrypt")



const port = process.env.PORT

app.use((req,res,next)=>{
    try{
    if (!(fs.existsSync(productsPath))){
         fs.writeFileSync(productsPath,"[]")
    }
    if(!(fs.existsSync(adminsPath))){
        fs.writeFileSync(adminsPath,"[]")
    }
    next()
}
catch (err){
    return res.status(500).send("internal server error")
}
})
app.use("/products", (req,res,next)=>{
    if (!(req.method === "DELETE" || req.method === "POST"||req.method==="PUT")){
        return next()
    }
    try{
        const username = req.query.username
        const password = req.query.password
        if (!username || !password) {
        return res.status(400).send("missing username or password");
        }
        const data = fs.readFileSync(adminsPath, "utf-8") || "[]"
        const admins = JSON.parse(data)
        const admin = admins.find((a) => a.username === username  )
        if (!admin){
            return res.status(401).send("username is not found")
        }
        const isMatch = bcrypt.compareSync(password, admin.password)
        if (!isMatch){
            return res.status(401).send("password is incorrect")
        }
        next()
    }catch (err){
        return res.status(500).send("internal server error")
    }
    
})



const products =require("./routes/products-routes.js")
app.use("/products", products)
const admins = require("./routes/admins-routes.js")
app.use("/admins", admins)



app.listen(port,()=>{console.log (`I am listening at port ${port } !`)})
