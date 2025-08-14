const category=require("../models/category")
const user=require("../models/user")
const {validationResult, body}=require("express-validator")
const shopinfo=require("../models/shopinfo")
const delivery=require("../models/delivery_range")
const fs=require("fs")
const a=require("../models/address")
const moment=require("moment-jalaali")
const comment=require("../models/comment")
const factor=require("../models/factor")
exports.submitactor=async(req,res,next)=>{
    try {
          const userId=req.userId        
                const finduser=await user.findOne({_id:userId})
                if(!finduser){
                    res.status(422).json({
                        message:"کاربر پیدا  نشد"
                    })
                }
                console.log(finduser.user_rool);
                
                if(finduser.user_rool!=2)
                {
                       res.status(422).json({
                        message:"شما اجازه دسترسی به این بخش نداریر"
                    })
                }
               
                const code=req.body.code
                const findfactor=await factor.findOne({factor_code:code})
                console.log(findfactor);
                
                if((!findfactor)&&(findfactor.order_type!="پیک")){
                const error=new Error("مشکلی در ثبت اطلاعات به وجود امده لطفا دقایقی دیگر دوباره امتحان کنید")
        error.status=422
        throw error
                }
                if(findfactor.order_status=="تحویل به پیک"){
        const error=new Error(`سفارش قبلا به پیک واگذار شده`)
        error.status=422
        throw error
                }
                if(findfactor.order_status=="تحویل داده شد"){
                     const error=new Error("این سفارش به کاربر تحویل داده شده")
        error.status=422
        throw error
                }
                    findfactor.delivery_guy=userId
                    findfactor.order_status="تحویل به پیک"
                    const savefactor=await findfactor.save()
                    if(!savefactor){
                               const error=new Error("مشکلی در ثبت اطلاعات به وجود امده لطفا دقایقی دیگر دوباره امتحان کنید")
        error.status=422
        throw error
                    }
                    res.status(200).json({
                        message:"سفارش با موفقیت در پنل پیک ثبت شد"
                    })
    } catch (error) {
        next(error)
    }
}
exports.showdeliveryfactor=async(req,res,next)=>{
    try {
        const userId=req.userId        
                const finduser=await user.findOne({_id:userId})
                if(!finduser){
                    res.status(422).json({
                        message:"کاربر پیدا  نشد"
                    })
                }
                console.log(finduser.user_rool);
                
                if(finduser.user_rool!=2)
                {
                       res.status(422).json({
                        message:"شما اجازه دسترسی به این بخش نداریر"
                    })
                }        const startday= new Date()
        startday.setHours(0,0,0,0)
        const enddate=new Date()
        enddate.setHours(23,59,59,99)
        let fctor=[]
        const time=await shopinfo.find()
            const findfactornotfinish=await factor.find({delivery_guy:userId,order_status:"تحویل به پیک"})
            
          for (let index = 0; index < findfactornotfinish.length; index++) {
            const User=await user.findById({_id:findfactornotfinish[index].user})
            const compeletename=User.user_firstname+""+User.user_lastname
            const mobile=User.user_mobile
            const address=await a.findOne({_id:findfactornotfinish[index].address})
            const distance=address.address_distance
            const detail=address.address_detail
            const date=new Date( findfactornotfinish[index].updatedAt)
            const newdate=new Date(date.getTime()+time[0].delivery_time*60*1000)
            const hour=newdate.getHours().toString().padStart(2,'0')
            const mi=newdate.getMinutes().toString().padStart(2,'0')
            console.log(date.getMinutes());
            
            const handm=hour+":"+mi
            fctor.push({
                name:compeletename,
                mobile:mobile,
                distance:distance,
                detail:detail,
                time:handm,
factor:findfactornotfinish[index]
            })

          }
                res.status(200).json({
             
                    message:"سفارشات در حال ارسال",
                    fctor:fctor
                })
    } catch (error) {
        next(error)
    }
}
exports.finishorder=async(req,res,next)=>{
    try {
          const userId=req.userId        
                const finduser=await user.findOne({_id:userId})
                if(!finduser){
                    res.status(422).json({
                        message:"کاربر پیدا  نشد"
                    })
                }
                console.log(finduser.user_rool);
                
                if(finduser.user_rool!=2)
                {
                       res.status(422).json({
                        message:"شما اجازه دسترسی به این بخش نداریر"
                    })
                }
               
                const code=req.body.code
                const findfactor=await factor.findOne({factor_code:code})
                console.log(findfactor);
                
                if((!findfactor)&&(findfactor.order_type!="پیک")){
                const error=new Error("مشکلی در ثبت اطلاعات به وجود امده لطفا دقایقی دیگر دوباره امتحان کنید")
        error.status=422
        throw error
                }
  
                if(findfactor.order_status=="تحویل داده شد"){
                     const error=new Error("این سفارش به کاربر تحویل داده شده")
        error.status=422
        throw error
                }
               
                    findfactor.order_status="تحویل داده شد"
                    findfactor.factor_status="پرداخت شده"
                    const savefactor=await findfactor.save()
                    if(!savefactor){
                               const error=new Error("مشکلی در ثبت اطلاعات به وجود امده لطفا دقایقی دیگر دوباره امتحان کنید")
        error.status=422
        throw error
                    }
                    res.status(200).json({
                        message:"سفارش با موفقیت  به کاربر تحویل داده شد"
                    })
    } catch (error) {
        next(error)
    }
}
exports.process=async(req,res,next)=>{
try {
      const userId=req.userId     
     const finduser=await user.findOne({_id:userId})
                if(!finduser){
                    res.status(422).json({
                        message:"کاربر پیدا  نشد"
                    })
                }
                console.log(finduser.user_rool);
                
                if(finduser.user_rool!=2)
                {
                       res.status(422).json({
                        message:"شما اجازه دسترسی به این بخش نداریر"
                    })
                }
                const{start,end}=req.body
                const s=moment(start,"jYYYY-jMM-jDD").startOf("date").toDate()
                const e=moment(end,"jYYYY-jMM-jDD").endOf("date").toDate()
                let cash=0
                let with_cash=0
                let card=0
                let with_card=0
                let onprice=0
                let online=0
                let totalprice=0
                let delivery_price=0
                let proce={ with_card:with_card,
                        card:card,
                        with_cash:with_cash,
                        cash:cash,
                        online:online,
                        online_price:onprice}
                const find=await factor.find({updatedAt:{$gte:s,$lte:e}})
                for (let index = 0; index < find.length; index++) {
                   switch (find[index].payment_method) {
                    case "کارتخان":
                        with_card++
                        card+=find[index].totalprice
                        break;
                     case "نقدی":
                        with_cash ++
                        cash+=find[index].totalprice
                        break;
                          case "پرداخت انلاین":
                        online++
                        onprice+=find[index].totalprice
                        break;
                    default:
                        break;
                   }
                    totalprice+=find[index].totalprice
                    delivery_price+=find[index].delivery_price
                    proce={
                                   with_card:with_card,
                        card:card,
                        with_cash:with_cash,
                        cash:cash,
                        online:online,
                        online_price:onprice
                    }
                }
                res.status(200).json({
                    message:"عملکرد  پیک در بازه انتخابی",
                    proce:proce,
                    totalprice:totalprice,
                    delivery_price:delivery_price

                })

} catch (error) {
    next(error)
}
}