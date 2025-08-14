const mongoose=require("mongoose")
const { required } = require("nodemon/lib/config")
const Schema=mongoose.Schema
const category=new Schema({
    title:{type:String,required:true},
    imageUrl:{type:String,required:true},
    priority:{type:Number,required:true},
    active:{type:Boolean}
})
module.exports=mongoose.model("category",category)