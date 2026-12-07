const mongoose=require('mongoose');

const schema=new mongoose.Schema({
   firstname:{
      type:String,
      required:true,
   },
   lastname:{
      type:String,
      required:true,
   },
   username:{
      type:String,
      required:true,
   },
   email:{
      type:String,
      required:true,
   },
   phone:{
      type:String,
      required:true,
   },
   highestUnlocked: {
    type: Number,
    default: 1,
    min: 1,
    max: 5
   },
   password:{
      type:String,
      required:true,
   },
   resetCodeHash: {
    type: String,
    default: null
},

resetCodeExpires: {
    type: Date,
    default: null
},

resetCodeVerified: {
    type: Boolean,
    default: false
}
})
const User=new mongoose.model('User',schema);
 module.exports=User;