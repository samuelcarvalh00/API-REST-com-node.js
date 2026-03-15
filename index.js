import express from "express"
const app = express();
const port = 3000


app.listen(port, (error) => {
if(error){
    console.log("deu erro")
    return
    }
    console.log("subiu meu mano")
})

