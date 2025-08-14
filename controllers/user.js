const Food=require("../models/food")
const {validationResult, body}=require("express-validator")
const address=require("../models/address")
const Category=require("../models/category")
const comment=require("../models/comment")
const moment=require("moment-jalaali")
const info=require("../models/shopinfo")
const food = require("../models/food")
const factor=require("../models/factor")
const user=require("../models/user")
const haversinedistance=require("haversine-distance")
const bcrypt = require("bcryptjs");
const answer=require("../models/comment_answer")
const sms_api=require("../api/otp_sms")
const otp=require("../models/otp")
const datjs=require("dayjs")
const jwt = require("jsonwebtoken");
const axios=require("axios")
const delivery_range = require("../models/delivery_range")
const { application } = require("express")
exports.showfood=async(req,res,next)=>{
//find discount foods


const food=await Food
.find()
const category=await Category.find()


// const category=await Category.find({})

// const categoriesmap={}
// category.forEach(cat=>{
//     categoriesmap[cat._id.toString()]=cat.priority
// })
// console.log(categoriesmap);
// const foods=await Food.find()
// foods.sort((a,b)=>{
//     const prioritya=categoriesmap[a.category.toString()]
//     const priorityb=categoriesmap[b.category.toString()]
//     if(prioritya!==priorityb)
//     {
//         return prioritya-priorityb
//     }
//     return a._id.getTimestamp()-b._id.getTimestamp()
// })
// res.json({  food:food,message1:"discount",foods:foods,message2:"without discount"})
// const price=10000

// const food=new Food({
// food_title:"هات داگ",
// food_price:price,
// food_description:" هات داگ تنوری",
// food_imageUrl:"images/download.jpg",
// category:"6834aa234ed909d43cddb011"

// })
res.status(200).json({
    message:"hello on top father you are a real ex jendeh",
    food:food,
    category:category
})

}
exports.singlefood=async(req,res,next)=>{
  try {
    const id=req.body.id
    const findfood=await Food.findOne({_id:id})
const finc=await comment.find({comment_status:true,"comment_food.food_id":id})


    let comments=[]
    for (let index = 0; index < finc.length; index++) {
      const User=finc[index].user_id
      const find_user=await user.findOne({_id:User})
   
      
      const fullname=find_user.user_firstname+""+find_user.user_lastname
      const comment_text=finc[index].comment_text
      const mdate=finc[index].updatedAt
      const comment_date=moment(mdate).format("jYYYY/jMM/jDD")
        
      const an=await answer.findOne({usercomment:finc[index]._id})
      let answer_comment
      let answer_date
      let answer_by
    if(an===null)
  {
    answer_comment=""
    answer_by=""
    answer_date=""
  }
  else{
    answer_comment=an.text
    answer_by=an.answer_by
    const dateans=an.createdAt
     answer_date=moment(dateans).format("jYYYY/jMM/jDD")}
    
     comments.push({
      fullname:fullname,
      comment_text:comment_text,
      comment_date:comment_date,
      answer_comment:answer_comment,
      answer_date:answer_date,
      answer_by:answer_by
     })
    
     
  }
 res.status(200).json({
  cooment:comments,
  food:findfood
 })
  } catch (error) {
    next(error)
  }
}
exports.shopingcard=async(req,res,next)=>{
     try {
      const userId=req.userId
    const {card}=req.body
 let user_address=0

const result =await address.find({user:userId})
    console.log(result);
    user_address=result
    if(result==""){
    user_address="شما هموز ادرسی ثبت نکردید"
    }
    console.log(result);
     const foodprocess=[]
    let card_price=0
       if(card===""){
        res.status(422).json({
            message:"خطا در سیستم",
        })
    }
    else{  console.log(card);
    for (let i=0;i<card.length;i++){
   console.log();
   let find=await Food.findOne({_id:card[i]._id.toString()})
   let price=find.food_price*card[i].quantity
          foodprocess.push({
            food_id:find._id,
            quantity:card[i].quantity,
            foodtotalprice:price,
            price:find.food_price
          })
      card_price=card_price+price
    }
    const findinfo=await info.find()
    const payandstatus=[
    {
      salon_status:findinfo[0].salon_status,
      salon_time:findinfo[0].salon_or_out_time,
      salon_payment:findinfo[0].salon_payment_methode

    },
    {
       out_status:findinfo[0].out_status,
       out_time:findinfo[0].salon_or_out_time,
      out_payment_method:findinfo[0].out_payment_method
    },
  {
    delivery_status:findinfo[0].delivery_status,
    delivery_time:findinfo[0].delivery_time,
      delivery_payment_method:findinfo[0].delivery_payment_method
  }
    ]
    
  console.log(user_address);

   res.status(200).json({
    message:"اطلاعات سبد خرید",
    foodprocess:foodprocess,
    totalprice:card_price,
    payandstatus:payandstatus,
    user_address:user_address
   })}
     } catch (error) {
        next(error)
     }
// const Factor=await factor.find() 
}
exports.sunmitorder=async(req,res,next)=>{
  try {
    const userId=req.userId
     const {card,user_address,order_type,payment_method}=req.body
     const finduser=await user.findById({_id:userId})
 
     const foodprocess=[]
    let card_price=0
       if(card===""){
        res.status(422).json({
            message:"خطا در سیستم",
        })
    }
    else{  console.log("55");
    for (let i=0;i<card.length;i++){
   console.log(userId);
   let find=await Food.findOne({_id:card[i]._id.toString()})
   let tprice=find.food_price*card[i].quantity
          foodprocess.push({
            food:find._id,
            name:find.food_title,
            quantity:card[i].quantity,
            price:find.food_price,
            tprice:tprice,
          })
      card_price=card_price+tprice
        }
      }
      let fa
      
      if(order_type!=="پیک"){
          fa=0
      }
      else{
        if(user_address==""){
          res.status(422).json({
            message:"باید ادرس خود را انتخاب کنید"
          })
        }
    
        
        fa=await address.findOne({_id:user_address})
        console.log(user_address);
      }
      let factor_status="در انتظار پرداخت"
      if(payment_method==="پرداخت انلاین"){
        factor_status="پرداخت شده"
      }
      console.log(fa);
      
      
      const code=await factor.count()
       const totalprice=(fa==0?0:fa.address_price)+card_price
      const save=new factor({
        user:userId,
        totalprice:totalprice,
        address:fa==0?null:fa._id,
         delivery_price:fa==0?0:fa.address_price,
        order_type:order_type,
        card_price:card_price,
        factor_detail:foodprocess,
        factor_code:code+1000,
        payment_method:payment_method,
        factor_status:factor_status,
      })
      const result=await save.save()
      if(result){
        for (let index = 0; index < foodprocess.length; index++) {
       let findfood=await food.findOne({_id:foodprocess[index].food})
       let sell=findfood.food_sell_count+Number(foodprocess[index].quantity)
        findfood.food_sell_count=findfood.food_sell_count+Number(foodprocess[index].quantity)
        findfood.food_quantity=findfood.food_quantity-Number(foodprocess[index].quantity)
        await findfood.save()
        console.log(sell);
        
        }
        res.status(200).json({
          message:"سفارش شما با موفقیت ثبت شدو",
          factor:result
        })
      }
      else{
        res.status(422).json({
          message:"مشکل در صبت فاکتور"
        })
      }

 
  } catch (error) {
    next(error)
  }
}
exports.add_comment=async(req,res,next)=>{
  try {
    const userId=req.userId
     const finduser=await user.findOne({_id:userId})
            if(!finduser){
                res.status(422).json({
                    message:"کاربر پیدا  نشد"
                })
              }
              const {code,text}=req.body
              const find_factor=await factor.findOne({user:userId,factor_code:code})
              if(!find_factor)
              {
                res.status(404).json({
                  message:"متسفانه مشکلی در این بخش به وجود امده لطفا دقایق دیگر دوباره تلاش کنید"
                })
              }
              let food=[]
              for (let index = 0; index < find_factor.factor_detail.length; index++) {
                let id=find_factor.factor_detail[index].food
              food.push({food_id:id})
              }
              const Comment=new comment({
                  user_id:userId,
                    comment_text:text,
               
                    comment_food:food,
              })
              const save=await Comment.save()
              if(!save){
                res.status(422).json({
                  message:"متسفانه مشکلی در این بخش به وجود امده لطفا دقایق دیگر دوباره تلاش کنید"
                })
              }
              res.status(200).json({
                message:"نظر شما با موفقیت ثبت شد "
              })
              // console.log(food);
              // const findcomment=await comment.find()
              // const ff=await Food.findOne({_id:findcomment[0].comment_food[0].food_id})
              // console.log(ff);
              
  } catch (error) {
    next(error)
  }
}
exports.singin=async(req,res,next)=>{
 try {
  const errors=validationResult(req)
  if(!errors.isEmpty()){
    console.log(errors);
    
 res.status(422).json({
 message:"ظفا شماره تلفن خود را به درستی  وارد نمایید"
})
 return
  }
 

  const to=req.body.phone
  let text=Math.floor(1000+Math.random()*9000).toString()
  const finduser=await user.findOne({user_mobile:to})
  if(finduser){
    res.status(422).json({
      message:"این شماره قبلا ثبت شده "
    })
  }
  let count=0
  let block=false
  const findphone=await otp.findOne({phone:to})
  if(findphone){
  let handeltime=findphone.lasttime
let now=datjs()
let dif=now.diff(handeltime,"secend")

 
  count=findphone.countreq+1
    if(findphone.countreq>4){
    block=true
    console.log("ab");
    }
    if(findphone.block_status==true){
     res.status(422).json({
      message:"به دلیل  درخاست های مکرر جهت حفظ امنیت اسن شماره در لیست سیاه قرار گرفته و دیگر اجازه درخواست پیامک  ندارید"
     })
     throw error
      }
    //   const result=await sms_api.sendsms({
//     bodyId:338587,
//     to:to,
//    args:[text.toString()],
//   }
// )


if((dif/1000)/60>3){
console.log((dif/1000)/60);


 const result=await sms_api.sendsms({
    bodyId:338587,
    to:to,
   args:[text.toString()],
  })
findphone.countreq=count
findphone.otp_code=text
findphone.block_status=block
findphone.lasttime=Date.now()
  findphone.save()

  res.status(201).json({
    message:"success again"
  })
}
else{
   res.status(422).json({
    message:"فاصله درخاست شکا کم تر از دو دقیقه میباشد",
   
  })
}
  
  return

 }
 else{
 console.log(to);
  
  const result=await sms_api.sendsms({
    bodyId:338587,
    to:to,
   args:[text.toString()],
  }
)
if(!result){
  res.status(422).json({
    message:"اشکالی در ارسال  کد تایید پیش امده لطفا دوباره امتحان کنید"
})
}


  const otpsave=new otp({
    phone:to,
    countreq:count,
    firttime:Date.now(),
    otp_code:text
  })  
  otpsave.save()
  res.status(201).json({
    message:"success"
  })
} 
 }
 catch (error) {
if(!error.statuscode)
{
  error.message="مشکلی پیش امده لطفا دقایق دیگر دوباره امتحان کنید"
  error.statuscode=500
}
  next(error)
 }
  
}
exports.verificaton=async(req,res,next)=>{
  try{
  const errors=validationResult(req)
  if(!errors.isEmpty()){
    console.log(errors);
      res.status(422).json({
      message:"ظفا شماره تلفن خود را به درستی  وارد نمایید"
})
  }
  const {phone,code}=req.body

  const findphone=await otp.findOne({phone:phone})
    let handeltime=findphone.lasttime
    let now=datjs()
    let dif=now.diff(handeltime,"secend")
    if((dif/1000)/60>3)
    {
      console.log((dif/1000)/60);
      
      res.status(422).json({
        message:"کد وارد شده منقضی شده است"
      })
    }
   if(findphone.otp_code==code)
   {
    findphone.verificaton_status=true
    findphone.save()
    res.status(201).json({
      message:"success"
    })
   }
   else{
    res.status(422).json({
      message:"کد معتبر نیست"
    })
   }
  }
  catch(error){
    if(error.statuscode==="")
    {
      error.statuscode=500
      error.message="مشکلی پیش امده لطفا دقایق دیگر دوباره امتحان کنید"

    }

    next(error)
  }
}
exports.signinuser=async(req,res,next)=>{
  try {
const errors=validationResult(req)
  if(!errors.isEmpty()){
    let er=[]
    
    
const message=errors.array().filter(err=>err.msg!=='Invalid value')


if(message.length>0){
    const text=message.forEach(e=>{
 er.push({"فیلد":e.path,"پیام":e.msg})})
 res.status(422).json({
 message:er
 
 })
 return
  }

}

 
  const{phone,user_firstname,user_lastname,user_password}=req.body
  const findphone=await otp.findOne({phone:phone})
  if(!findphone){res.status(422).json({
     message:"فرایند اعتبار سنجی با مشکل روبرو شد لطفادوباره امتحان کنید"
  })
  return
}
 if(findphone.verificaton_status!=true){
  res.status(422).json({
     message:"فرایند اعتبار سنجی با مشکل روبرو شد لطفادوباره امتحان کنید"
  })
  return
 }
   let handeltime=findphone.lasttime
    let now=datjs()
    let dif=now.diff(handeltime,"secend")
  if((dif/1000)/60>10){
    res.status(422).json({
      message:"فرایند اعتبار سنجی با مشکل روبرو شد لطفادوباره امتحان کنید"
    })
  }
 
  const hashedPassword = await bcrypt.hash(user_password, 12);
const result=new user({
  user_mobile:phone,
  user_firstname:user_firstname,
  user_lastname:user_lastname,
  user_password:hashedPassword
})
  const save=await result.save()
if(save){
  res.status(201).json({
    message:"ثبت نام شما با موفقیت انجام شد"
  })
  const delet=await otp.deleteOne({phone:phone})
  if(delet){
    console.log("delete is succssesfuly");
    
  }
}
else{
  res.status(422).json({
    message:"مشکل در ثبت کاربر"
  })
}
  } catch (error) {
     if(error.statuscode==="")
    {
      error.statuscode=500
      error.message="مشکلی پیش امده لطفا دقایق دیگر دوباره امتحان کنید"

    }

    next(error)
  }
  }
exports.login=async(req,res,next)=>{
  try {
  const errors=validationResult(req)
  if(!errors.isEmpty()){
    let er=[]  
const message=errors.array().filter(err=>err.msg!=='Invalid value')


if(message.length>0){
    const text=message.forEach(e=>{
 er.push({"فیلد":e.path,"پیام":e.msg})})
const error=new Error(er)
error.status=422
 throw error
  }

}
     const {phone,password}=req.body
     console.log(phone);
     
  const User=await user.findOne({user_mobile:phone})

  
  if (!User) {
   
    
   res.status(422).json({
    message:"رمز عبور یا شماره همراه اشتباه می باشد"
   })
   return
  }
  console.log(User.user_mobile);
  
  const isEqual = await bcrypt.compare(password, User.user_password);
    if (!isEqual) {
    res.status(422).json({
    message:"رمز عبور یا شماره همراه اشتباه می باشد"
   })
  }
  
    const token = jwt.sign(
      { phone: User.user_mobile, userId: User._id.toString() },
      "a",
      {
        expiresIn: "1y",
      }
    )
     res.status(200).json({ token: token, userId: User._id.toString() });

  } catch (error) {
      if (!error.statusCode) {
    error.statusCode = 500;
  }
  next(error);
 
  }
 }
exports.forgetpassword=async(req,res,next)=>{
  
 try {
  const errors=validationResult(req)
  if(!errors.isEmpty()){
    let er=[]
    
    
const message=errors.array().filter(err=>err.msg!=='Invalid value')


if(message.length>0){
    const text=message.forEach(e=>{
 er.push({"فیلد":e.path,"پیام":e.msg})})
 res.status(422).json({
 message:er
 
 })
 return
  }

}
  const to=req.body.phone
   console.log(to);
  const finduser=await user.findOne({user_mobile:to})
if(!finduser){
  res.status(422).json({
    message:"کاربری با این شماره تلفن یافت نشد"
  })
}
  let text=Math.floor(1000+Math.random()*9000).toString()
 console.log(to);
 
  let count=0
  let block=false
  const findphone=await otp.findOne({phone:to})
  if(findphone){
  let handeltime=findphone.lasttime
let now=datjs()
let dif=now.diff(handeltime,"secend")

 
  count=findphone.countreq+1
    if(findphone.countreq>4){
    block=true
    console.log("ab");
    }
    if(findphone.block_status==true){
     res.status(422).json({
      message:"به دلیل  درخاست های مکرر جهت حفظ امنیت اسن شماره در لیست سیاه قرار گرفته و دیگر اجازه درخواست پیامک  ندارید"
     })
     throw error
      }

console.log((dif/1000)/60);

if((dif/1000)/60>3){
console.log(count);
console.log(5);
 const result=await sms_api.sendsms({
    bodyId:338587,
    to:to,
   args:[text.toString()],
  })
findphone.countreq=count
findphone.otp_code=text
findphone.block_status=block
findphone.lasttime=Date.now()
  findphone.save()

  res.status(201).json({
    message:`کد تایید با موفقیت به شماره${to}ارسال شد`
  })
}
else{
   res.status(422).json({
    message:"فاصله درخاست شکا کم تر از دو دقیقه میباشد",
    findphone:findphone
  })
}
  
  return

 }
 else{
 console.log(to);
  
  const result=await sms_api.sendsms({
    bodyId:338587,
    to:to,
   args:[text.toString()],
  }
)
if(!result){
  res.status(422).json({
    message:"اشکالی در ارسال  کد تایید پیش امده لطفا دوباره امتحان کنید"
})
}
console.log(count);

  const otpsave=new otp({
    phone:to,
    countreq:count,
    firttime:Date.now(),
    otp_code:text
  })  
  otpsave.save()
  res.status(201).json({
    message:`کد تایید با موفقیت به شماره${to}ارسال شد`
  })
}
}
 
catch (error) {
if(!error.statuscode)
{
  error.message="مشکلی پیش امده لطفا دقایق دیگر دوباره امتحان کنید"
  error.statuscode=500
}
  next(error)
 }
}
exports.newpassword=async(req,res,next)=>{
 try {

  
  const errors=validationResult(req)
  if(!errors.isEmpty()){
    let er=[]
    
    
const message=errors.array().filter(err=>err.msg!=='Invalid value')


if(message.length>0){
    const text=message.forEach(e=>{
 er.push({"فیلد":e.path,"پیام":e.msg})})
 res.status(422).json({
 message:er
 
 })
 return
  }

}
    const {phone,password}=req.body
  const findphone=await otp.findOne({phone:phone})
  if(!findphone){res.status(422).json({
     message:"فرایند اعتبار سنجی با مشکل روبرو شد لطفادوباره امتحان کنید"
  })
  return
}
 if(findphone.verificaton_status!=true){
  res.status(422).json({
     message:"فرایند اعتبار سنجی با مشکل روبرو شد لطفادوباره امتحان کنید"
  })
  return
 }

    console.log(req.boy);
    
  const finduser=await user.findOne({user_mobile:phone})
  const hashedPassword = await bcrypt.hash(password, 12);
  finduser.user_password=hashedPassword
  const result=await finduser.save()
  if(result){
    const d=await otp.deleteOne({phone:phone})
    res.status(201).json({
  message:"رمز عبور شما با موفقیت ویرایش شد"
    })}
    else{
      res.status(422).json({
        message:"عملیات با خطا مواجه شد لطفا دوباره تلاش کنید"
      })
    }
 } 
  catch (error) {
      if (!error.statusCode) {
    error.statusCode = 500;
  }
  next(error);
 
  }
 }
 exports.findlink=async(req,res,next)=>{
try {
   const errors=validationResult(req)
  if(!errors.isEmpty()){
    let er=[]
    
    
const message=errors.array().filter(err=>err.msg!=='Invalid value')


if(message.length>0){
    const text=message.forEach(e=>{
 er.push({"فیلد":e.path,"پیام":e.msg})})
 res.status(422).json({
 message:er
 
 })
 return
  }

}
 

 
const result2=(req.body.link2)

const result=await info.find()
console.log(result[0].location.lon);
const userId=req.userId
const {address_title,address_detail}=req.body
console.log(address_detail);

const finalresult=await axios.get(`https://map.ir/distancematrix?origins=b,${result[0].location.lat},${result[0].location.lon}&destinations=c,${result2[0].lat},${result2[1].lon}`,{
  headers:{
    "x-api-key":"eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6IjM3MmRjMDkzYzE2N2ZkMzc2ZDhmY2QyNGVhNzUwOTI3NTI4ZDFiNGY3ZDU1YzkwNmYyODVlNTA1ODBjOGQzZjc1NjgzYzM4ODcwY2VkYmY1In0.eyJhdWQiOiIzMjk4OSIsImp0aSI6IjM3MmRjMDkzYzE2N2ZkMzc2ZDhmY2QyNGVhNzUwOTI3NTI4ZDFiNGY3ZDU1YzkwNmYyODVlNTA1ODBjOGQzZjc1NjgzYzM4ODcwY2VkYmY1IiwiaWF0IjoxNzUwMTkzNDg4LCJuYmYiOjE3NTAxOTM0ODgsImV4cCI6MTc1Mjc4NTQ4OCwic3ViIjoiIiwic2NvcGVzIjpbImJhc2ljIl19.MLBkSA0lYLyto9PCCoQF6WQ0X7dGcMtDjW5_NSnLP6w1wYBGoqgv69wuJtjobc5K23soy-_MIodykH878pYX2JnNhnKYBeAnxpW7KNbnsPPdov0-ouRNRok_ULfoKs51UPh48sZB3ZSdDSj0BpuphUKN1wV4-PLiyoibey9DN9Fdkw2NqHu9mzjhe9NFX5Vsbwge_jFSebrZZC1_IfeP9kPQDE-e5DR6ESCqyEwBra62ktKas3TP0cnvHMxcPFDJqhrRPG1Sq8yBg5lnUD6vRKG7vjgqoNyYk2w1qPYMVPKdhUniyNgB8RxsmMwPd3fEAgJBJeA-SjAzH-d9kTXXgg"
  }
})

const d=await delivery_range.find()
console.log(d);

const rout=finalresult.data
const distance=rout.distance[0].distance
console.log(distance);
if(distance>d[0].shop_deliveryrange){
  res.status(422).json({
    message:"متسفانه ادرس شما خارج از محدوده رستوران می باشد"
  })
}
let address_price
if(distance<=1000){
  console.log(d[0].range.length);
  console.log(d[0].range[1].min_range);
  
for (let index = 0; index < d[0].range.length; index++) {
  
  if(distance>=d[0].range[index].min_range && distance<=d[0].range[index].max_range)
  { 
    address_price=d[0].range[index].price
    console.log(55);
    
  break
  }
  else{
    index++
  }
}
console.log(rout.distance[0].distance);

}

const Address=new address({
      user:userId,
      address_title:address_title,
      address_detail:address_detail,
      address_coordinates:[{
          lat:result2[0].lat,
          lon:result2[1].lon
      }],
      address_price:address_price,
      address_distance:distance
})
const save=await Address.save()
if(save){
  res.status(201).json({
    message:"ادرس با موفقیت ذخیره شد"
  })
}



} catch (error) {
  if(!error.statusCode){
    error.statusCode=500
  }
  next(error)
}

 }
 exports.useraddress=async(req,res,next)=>{
  try {
  const userId=req.userId
  const findaddress=await address.find({user:userId})
  console.log();
  
  if(findaddress.toString()==""){
   res.status(422).json({
    message:"هنوز ادرسی ثبت نکردید"
   })  
  }
    res.status(200).json({
      message:"ادرس های شما:",
      address:findaddress
    })
  } catch (error) {
 console.log(error);
  }
 }
exports.update_address=async(req,res,next)=>{
  try {
    const errors=validationResult(req)
  if(!errors.isEmpty()){
    let er=[]
    
    
const message=errors.array().filter(err=>err.msg!=='Invalid value')


if(message.length>0){
    const text=message.forEach(e=>{
 er.push({"فیلد":e.path,"پیام":e.msg})})
 res.status(422).json({
 message:er
 
 })
 return
  }

}
 const a=req.body.address
 console.log(a);
 
const findaddress=await address.findOne({_id:a})
if(findaddress===""){
  res.status(422).json({
    message:"عملیات با خطا مواجه شده"
  })
}
const result2=(req.body.link2)
const result=await info.find()
console.log(result[0].location.lon);
const userId=req.userId
const {address_title,address_detail}=req.body
console.log(address_detail);

const finalresult=await axios.get(`https://map.ir/distancematrix?origins=b,${result[0].location.lat},${result[0].location.lon}&destinations=c,${result2[0].lat},${result2[1].lon}`,{
  headers:{
    "x-api-key":"eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6IjM3MmRjMDkzYzE2N2ZkMzc2ZDhmY2QyNGVhNzUwOTI3NTI4ZDFiNGY3ZDU1YzkwNmYyODVlNTA1ODBjOGQzZjc1NjgzYzM4ODcwY2VkYmY1In0.eyJhdWQiOiIzMjk4OSIsImp0aSI6IjM3MmRjMDkzYzE2N2ZkMzc2ZDhmY2QyNGVhNzUwOTI3NTI4ZDFiNGY3ZDU1YzkwNmYyODVlNTA1ODBjOGQzZjc1NjgzYzM4ODcwY2VkYmY1IiwiaWF0IjoxNzUwMTkzNDg4LCJuYmYiOjE3NTAxOTM0ODgsImV4cCI6MTc1Mjc4NTQ4OCwic3ViIjoiIiwic2NvcGVzIjpbImJhc2ljIl19.MLBkSA0lYLyto9PCCoQF6WQ0X7dGcMtDjW5_NSnLP6w1wYBGoqgv69wuJtjobc5K23soy-_MIodykH878pYX2JnNhnKYBeAnxpW7KNbnsPPdov0-ouRNRok_ULfoKs51UPh48sZB3ZSdDSj0BpuphUKN1wV4-PLiyoibey9DN9Fdkw2NqHu9mzjhe9NFX5Vsbwge_jFSebrZZC1_IfeP9kPQDE-e5DR6ESCqyEwBra62ktKas3TP0cnvHMxcPFDJqhrRPG1Sq8yBg5lnUD6vRKG7vjgqoNyYk2w1qPYMVPKdhUniyNgB8RxsmMwPd3fEAgJBJeA-SjAzH-d9kTXXgg"
  }
})

const d=await delivery_range.find()
console.log(d);

const rout=finalresult.data
const distance=rout.distance[0].distance
console.log(distance);
if(distance>d[0].shop_deliveryrange){
  res.status(422).json({
    message:"متسفانه ادرس شما خارج از محدوده رستوران می باشد"
  })
}
let address_price
if(distance<=1000){
  console.log(d[0].range.length);
  console.log(d[0].range[1].min_range);
  
for (let index = 0; index < d[0].range.length; index++) {
  
  if(distance>=d[0].range[index].min_range && distance<=d[0].range[index].max_range)
  { 
    address_price=d[0].range[index].price
    console.log(55);
    
  break
  }
  else{
    index++
  }
}
console.log(rout.distance[0].distance);

}
console.log(rout.distance[0].distance);
   findaddress.address_title=address_title,
      findaddress.address_detailaddress_detail,
      findaddress.address_coordinates[{
          lat:result2[0].lat,
          lon:result2[1].lon
      }],
      findaddress.address_price=address_price
      findaddress.address_distance=distance
      const save=await findaddress.save()
      if(save){
        res.status(201).json({
          message:"تغیرات با موفقیت ثبت شد"
        })
      }
}
   catch (error) {
  console.log(error);
   
  }
}
exports.delete_address=async(req,res,next)=>{
 try {
   const addressid=req.body.address
  const delete_address=await address.deleteOne({_id:addressid})
  if(delete_address){
    res.status(422).json({
      message:"ادرس مورد نظر با موفقیت حذف شد"
    })
  }
  else{
    res.status(422).json({
      message:"مشکلی در اجرای عملیات پیش امده لطفا دوباره امتحان کنید"
    })
  }
 } catch (error) {
  console.log(error);
  
 }
}
exports.userpanel=async(req,res,next)=>{
  try {
    const userId=req.userId
  const finduser=await user.findOne({_id:userId})
  const findfactor=await factor.find({user:userId})
  if(findfactor.toString()==""){
    res.status(201).json({
      userinfo:finduser,
      order_count:0,
      total_orderprice:0
    })
  }
  let totalprice=0
  for (let index = 0; index < findfactor.length; index++) {
    console.log(findfactor[index].totalprice);
    
   let factorprice=findfactor[index].totalprice

   totalprice=totalprice+factorprice 
  }
     res.status(201).json({
      userinfo:finduser,
      order_count:findfactor.length,
      total_orderprice:totalprice
    })
  } catch (error) {
    console.log(err);
    
  }
}