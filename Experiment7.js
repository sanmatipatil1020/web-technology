const express=require("express")
const app=express()
const port=3000

const user=[
    {id:1 , name:"sanmati", branch:"AIML"},
    {id:2 , name:"sanika", branch:"CSE"},
    {id:3 , name:"pratiksha", branch:"AIML"}
]

app.get("/users/:id",(req,res)=>{
    const id=parseInt(req.params.id);
    const person=user.find(u => u.id === id)
    if(person){
        res.json(person); 
    } else {
        res.status(404).send("User not found");
    }
})


app.listen(port,()=>{
console.log(`listening port ${port}`);

})