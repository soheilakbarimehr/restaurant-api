const mongoose=require("mongoose")
const tableschema=new mongoose.Schema({
    table_code:{type:Number,required:0}
})
module.exports=mongoose.model("table",tableschema)