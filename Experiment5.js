const express=require("express")
const app=express()
const port=3000

app.get('/',(req,res)=>{
    const current_date=new Date();
    res.json({
        message:"Hello World!",
        time:current_date
    })
})

app.listen(port,()=>{
console.log(`listening port ${port}`);

})