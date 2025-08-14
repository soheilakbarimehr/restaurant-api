const { verify } = require("jsonwebtoken")
const mongoose=require("mongoose")
const { verificaton } = require("../controllers/user")
const otp_schema=new mongoose.Schema({
    phone:{type:String},
    countreq:{type:Number},
    firttime:{type:Date},
    lasttime:{type:Date,default:Date.now()},
    expiretime:{type:Number,default:2},
    expire_status:{type:Boolean,default:false},
    block_status:{type:Boolean,default:false},
    otp_code:{type:Number},
    verificaton_status:{type:Boolean,default:false}
})
module.exports=mongoose.model("otp",otp_schema)