let express=require("express");
let bodyParser=require("body-parser");
let router=require("./routes/router.js")
require("dotenv").config();
let db=require("../db.js");
let app=express();

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));
app.use(express.json());
app.use("/",router)
module.exports=app;