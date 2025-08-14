const mongoose=require("mongoose")
const user_schema=new mongoose.Schema({
    user_mobile:{type:String,unique:true},
    user_firstname:{type:String},
    user_lastname:{type:String},
    user_rool:{type:Number,default:3},
    user_password:{type:String,required:true},
    user_premission:{
        dashbord:{type:Boolean,default:false},
        product:{type:Boolean,default:false},
        order:{type:Boolean,default:false},
        report:{type:Boolean,default:false},
        shopinfo:{type:Boolean,default:false},
        delivery:{type:Boolean,default:false},
        setting:{type:Boolean,default:false},
    }
    }
,{timestamps:true},{
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})
user_schema.virtual("j").get(function(){
    const roles={
        0:"مدیر",
        1:"صندوقدار",
        2:"پیک",
        3:"مشتری"
    }
    return roles[this.user_rool]||"نامشخص"
})
module.exports=mongoose.model("user",user_schema)