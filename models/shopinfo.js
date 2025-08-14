const mongoose=require("mongoose")
const { required } = require("nodemon/lib/config")
const infoschema=new mongoose.Schema({
    shop_name:{type:String,required:true},
    shop_logo:{type:String},
    shop_opentime:{type:Number},
    shop_closetime:{type:Number},
    shop_social:[
        {
            social_medialink:{type:String},
            social_mediaicon:{type:String}
        }
    ],
    delivery_opentime:{type:Number},
    delivery_closetime:{type:Number},
    enamad:[{
            enamad_medialink:{type:String},
            enamad_mediaicon:{type:String}
    }],
    foter:{type:String},
    location:{
        lat:{type:Number,default:29.689755,required:true},
        lon:{type:Number,default:52.472127,required:true},
     
    },
    delivery_status:{type:Boolean,default:true},
    delivery_payment_method:
        {
            with_card:{type:Boolean,default:true},
            with_cash:{type:Boolean,default:true},
            online:{type:Boolean,default:true}
        }
    ,
    salon_status:{type:Boolean,default:true},
    salon_payment_methode:        {
            with_card:{type:Boolean,default:true},
            with_cash:{type:Boolean,default:true},
            online:{type:Boolean,default:true}
        },
    out_status:{type:Boolean,default:true},
    out_payment_method:        {
            with_card:{type:Boolean,default:true},
            with_cash:{type:Boolean,default:true},
            online:{type:Boolean,default:true}
        },
        delivery_time:{type:Number},
        salon_or_out_time:{type:Number},
        contact_us:
            {
             
                phone_nuber:{type:Number}
            }
        
})
module.exports=mongoose.model("shopinfo",infoschema)