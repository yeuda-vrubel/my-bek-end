const express = require("express")
const router =  express.Router()

const fs = require("fs")
const path = require ("path")
const productsPath = path.join(__dirname, "..", "data", "products.json")

router.get("/",(req, res)=>{
    try {
        const data = fs.readFileSync(productsPath, "utf-8") || "[]"
        const products = JSON.parse(data)

        
        return res.status(200).json(products)
    } catch (error) {
        return res.status(500).send("error")
    }
    })


router.post ("/",(req, res)=>{
    try 
    {
        const databody  = req.body
        const  data = fs.readFileSync(productsPath,"utf-8")
       if(!data){
        fs.writeFileSync(productsPath,"[]")
       }
        
        const proudcts = JSON.parse(data)
        if (proudcts.findIndex(p=> p.id == databody.id)===-1){
            proudcts.push(databody)
            fs.writeFileSync(productsPath,JSON.stringify(proudcts))
            res.status(201).send(`add proudcte ${databody.name}`)
        }
        else{
            res.status(409).send("id already exists not added proudct")
        }
        

        
    } 
    catch (error)
    {
        res.status(500).send("error")
    }

})
router.put ("/:id",(req, res)=>{
    try 
    {
        const idprams=  req.params.id
        const data  = req.body
        const  dataproudct = fs.readFileSync(productsPath,"utf-8")
        const proudcts = JSON.parse(dataproudct)
        const index = proudcts.findIndex(p => p.id == idprams)
        if (index != -1){
            proudcts[index] = data
            fs.writeFileSync(productsPath,JSON.stringify(proudcts))
            return res.status(200).send(`Product updated ${data.name}`)
        }
        return  res.status(404).send("Product not found is not updated")
        } 
    catch (error)
    {
        res.status(500).send("error")
    }
})
router.delete ("/:id",(req, res)=>{
    try{
    const idprams=  req.params.id
    if (fs.existsSync(productsPath)){
        const  data = fs.readFileSync(productsPath,"utf-8")
        const proudcts =  JSON.parse(data)
        const index = proudcts.findIndex(p=> p.id == idprams)
        if (index != -1){
            const deletedProduct = proudcts[index].name
            proudcts.splice(index,1)
           fs.writeFileSync(productsPath, JSON.stringify(proudcts))
           res.status(200).send(`product ${deletedProduct} is deleted`)

        }
        else
             res.status(404).send("is not found is not delete")

    }
}catch (error){
    res.status(500).send("error")
}
    
})
router.get ("/:id",(req,res)=>{
    try{
    const idprams=  req.params.id
    const  data = fs.readFileSync(productsPath,"utf-8")
    const products =  JSON.parse(data)
    const product = products.find(p => p.id === idprams)
    if (!product) {
        return res.status(404).send("product not found");
    }
    return res.status(200).json(product)
    }catch (error){
        res.status(500).send("error")
    }   
})


















module.exports = router
