const mongoose=require("mongoose")
const { required } = require("nodemon/lib/config")
const user = require("./user")
const Schema=mongoose.Schema
const factor_schema=new Schema({
    user:{type:mongoose.Schema.Types.ObjectId,ref:"user"},
    delivery_guy:{type:mongoose.Schema.Types.ObjectId,ref:"user"},
    totalprice:{type:Number},
    address:{
   type:mongoose.Schema.Types.ObjectId,ref:"address"
    },
    delivery_price:{type:Number,default:0},
    order_type:{type:String,required:true},
    card_price:{type:Number},
    factor_detail:[{
        food:{type:mongoose.Schema.Types.ObjectId,ref:"food"},
        name:{type:String},
        quantity:{type:Number},
        price:{type:Number},
        tprice:{type:Number}
    }],
    order_status:{type:String,default:"در حال پردازش"},
    factor_status:{type:String,default:"در انتظار پرداخت"},
    order_description:{type:String,default:""},
    date:{type:Date,default:Date.now()},
    factor_code:{type:Number},
    payment_method:{type:String},
    submit_by:{type:mongoose.Types.ObjectId,ref:"user"}

},    {timestamps:true}

    )

module.exports=mongoose.model("fr",factor_schema)
