let app=require("./src/app.js")

app.listen(process.env.server_name,()=>{
    console.log("server started");
})