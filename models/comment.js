const mongoose=require("mongoose")
const commentSchema=new mongoose.Schema({
    user_id:{type:mongoose.Schema.Types.ObjectId,ref:"user"},
    comment_text:{type:String},
    comment_status:{type:Boolean,default:false},
    comment_food:[{food_id:{type:mongoose.Schema.Types.ObjectId,ref:"food"}}],
},{timestamps:true})
module.exports=mongoose.model("comment",commentSchema)