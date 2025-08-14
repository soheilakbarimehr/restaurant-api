const mongoose=require("mongoose")
const address_schema=new mongoose.Schema({
    user:{type:mongoose.Types.ObjectId,ref:"user"},
    address_title:{type:String,required:true},
    address_detail:{type:String,required:true},
    address_coordinates:[{
        lat:{type:Number,required:true},
        lon:{type:Number,required:true}
    }],
    address_price:{type:Number},
    address_distance:{type:Number}
})
module.exports=mongoose.model("address",address_schema)