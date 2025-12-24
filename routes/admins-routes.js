const express = require("express")
const router =  express.Router()

const fs = require("fs")
const path = require ("path")
const adminsPath = path.join(__dirname,"..", "data", "admins.json")
const bcrypt = require("bcrypt")

const saltRounds = 10

router.get("/",(req, res)=>{
    try 
    {
        const  data = fs.readFileSync(adminsPath,"utf-8")
        
        const admins = JSON.parse(data)
        res.status(200).json(admins)

        
    } 
    catch (error)
    {
        res.status(500).send(error)
    }
})
router.get ("/:id",(req,res)=>{
    try{
    const idprams=  req.params.id
    const  data = fs.readFileSync(adminsPath,"utf-8")
    const admins =  JSON.parse(data)
    const admin = admins.find(p => p.id === idprams)
    if (!admin) {
        return res.status(404).send("admin not found");
    }
    return res.status(200).json(admin)
    }catch (error){
        res.status(500).send("error")
    }   
})
router.post ("/", (req, res)=>{
    try 
    {
        const databody  = req.body
        const data = fs.readFileSync(adminsPath, "utf-8") || "[]"
        const admins = JSON.parse(data)

        console.log("password:", databody.password, "saltRounds:", saltRounds)

        if (admins.findIndex(p=> p.id == databody.id||p.username === databody.username)===-1){
            admins.push({
                id: databody.id,
                name: databody.name,
                username: databody.username,
                password: bcrypt.hashSync(databody.password,saltRounds)


                })
            fs.writeFileSync(adminsPath,JSON.stringify(admins))
            res.status(201).send(`add admin ${databody.name}`)
        }
        else{
            res.status(409).send("no added admin")
        }
        

        
    } 
    catch (error)
    {
        console.log("POST /admins error:", error) 
        res.status(500).send("error")
    }

})
router.put ("/:id", (req, res)=>{
    try 
    {
        const idprams=  req.params.id
        const databody  = req.body
        const data = fs.readFileSync(adminsPath, "utf-8") || "[]"
        const admins = JSON.parse(data)
        const index = admins.findIndex(p=> p.id == idprams)
        if (index === -1){
            return res.status(404).send("admin is not found")
        }
        

        if (admins.findIndex(p => p.username === databody.username)===-1){
            admins[index] = {
                id: databody.id,
                name: databody.name,
                username: databody.username,
                password:  bcrypt.hashSync(databody.password,saltRounds)

                }
            fs.writeFileSync(adminsPath,JSON.stringify(admins))
            res.status(201).send(`update admin ${databody.name}`)
        }
        else{
            res.status(409).send("username already exists not updated admin")
        }
        

        
    } 
    catch (error)
    {
        console.log( error) 
        res.status(500).send("error")
    }

})
router.delete ("/:id", (req, res)=>{
    try 
    {
        const idprams=  req.params.id
        const data = fs.readFileSync(adminsPath, "utf-8") || "[]"
        const admins = JSON.parse(data)
        const index = admins.findIndex(p=> p.id == idprams)
        if (index === -1){
            return res.status(404).send("admin is not found")
        }
        const deletedAdmin = admins[index].name
        admins.splice(index,1)
                      fs.writeFileSync(adminsPath, JSON.stringify(admins))
                      res.status(200).send(`admin ${deletedAdmin} is deleted`)
           
    } 
    catch (error)
    {
        console.log("DELETE /admins error:", error) 
        res.status(500).send("error")
    }

})



module.exports = router 
