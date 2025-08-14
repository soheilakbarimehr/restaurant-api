const mongoose=require("mongoose")
const { required } = require("nodemon/lib/config")
const Schema=mongoose.Schema
const food_schema=new Schema({
    food_title:{type:String,required:true},
    food_price:{type:Number,required:true},
    food_description:{type:String,required:true},
    food_imageUrl:{type:String,required:true},
    food_quantity:{type:Number,default:1000000000000000},
    category:{type:mongoose.SchemaTypes.ObjectId,ref:"category"},
    food_discount:{type:Number,default:null},
    
    fodd_exsist:{type:Boolean},
    food_sell_count:{type:Number,default:0},
    food_rate:{type: Number,default:4.5},
})
module.exports=mongoose.model("food",food_schema)
