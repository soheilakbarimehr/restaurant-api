const mongoose=require("mongoose")
const { required } = require("nodemon/lib/config")
const deliveryschema=new mongoose.Schema({
    shop_deliveryrange:{type:Number,required:true,default:1000},
    range:[{
    title:{type:String,required:true},
    min_range:{type:Number,required:true},
    max_range:{type:Number,required:true},
    price:{type:Number,required:true}
    }]
    
})
module.exports=mongoose.model("delivery",deliveryschema)