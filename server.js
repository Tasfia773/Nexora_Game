const express=require('express');
const path=require('path')
const mongoose=require('mongoose')
const router=require('./router.js');
require('dotenv').config();
const session=require('express-session')

const app=express();

app.use(express.static(__dirname));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized: false,
    cookie:{
        httpOnly:true,
        maxAge:1000*60*60,
    }
}))

app.get('/',(req,res)=>{
    
    res.sendFile(path.join(__dirname,"homepage.html"));
})
app.use('/',router);
async function startServer(){
try{
  await mongoose.connect(process.env.MONGO_URI)
   console.log("MongoDB connected successfully!");
app.listen(process.env.PORT || 3000, () => {
    console.log("app listening...");
});
}
catch(err){
    console.log(err)
}
}

startServer();

