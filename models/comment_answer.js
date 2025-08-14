const mongoose=require("mongoose")
const comment_answer_schema=new mongoose.Schema({
    answer_by:{type:String,default:"مدیر مجموعه"},
    text:{type:String,required:true},
    usercomment:{type:mongoose.Types.ObjectId,ref:"comment"}
},{timestamps:true})
module.exports=mongoose.model("comment_answer",comment_answer_schema)