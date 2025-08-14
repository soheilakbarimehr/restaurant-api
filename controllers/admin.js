const food=require("../models/food")
const category=require("../models/category")
const user=require("../models/user")
const {validationResult, body}=require("express-validator")
const shopinfo=require("../models/shopinfo")
const delivery=require("../models/delivery_range")
const moment=require("moment-jalaali")
const fs=require("fs")
const comment=require("../models/comment")
const answer=require("../models/comment_answer")
const factor=require("../models/factor")
const bcrypt=require("bcryptjs")
const path=require("path")
const { json } = require("body-parser")
const { name } = require("ejs")
//ثبت و تغیرات  محصولات
exports.show_food=async(req,res,next)=>{
    try {
        const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
        const findfood=await food.find()
    if(!findfood){
        res.status(200).json({
            message:"هنوز محصولی ثبت نشده"
        })
    }
    res.status(200).json({
        message:"محصولات ثبت شده:",
        findfood:findfood
    })
    } catch (error) {
        next(error)
    }
}
exports.show_cate=async(req,res,next)=>{
     try {
        const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
        const find_cate=await category.find()
    if(!find_cate){
        res.status(200).json({
            message:"هنوز محصولی ثبت نشده"
        })
    }
    res.status(200).json({
        message:"محصولات ثبت شده:",
        find_cate:find_cate
    })
    } catch (error) {
        next(error)
    }
}
exports.addcategory=async (req,res,next)=>{
    try {
     
        
    const {title,priority}=req.body
        const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }

        if(!req.file){
           const errors=new Error("لطفا عکس را بارگزاری کنید")
            errors.status=422
            throw errors
        }
      
        const Category=new category({
                title:title,
          imageUrl:(req.file.path),
         priority:priority
        })
       const save=await Category.save()
       if(save){
        res.status(200).json({
            message:"دسته بندی با موفقیت ذخیره شد"
        })
       }
       else{
        clearImage(req.file)
                   const errors=new Error(" عملیات با خطا مواجه شد لطفا دوباره تلاش کنید")
            errors.status=422
            throw errors
   
        
       }
        
    } catch (error) {
    
        next(error)
    }
}
exports.add_food=async(req,res,next)=>{
    try {
       const userId=req.userId
        const {title,price,description,quantity,category,discount,exsist,rate}=req.body
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
        if(!req.file){
            const error=new Error("لطفا   فیلد مربوط به عکس را وارد کنید");
            error.status=422
            throw error
        } 
          let finalprice
        if(!discount){
           
            
            finalprice=price
        }
      
        else{
         finalprice=(price-(price*discount/100))
        }
        
        const Food=new food({
            food_title:title,
            food_price:finalprice,
            food_description:description,
            food_imageUrl:req.file.path,
            food_quantity:quantity,
            category:category,
            food_discount:discount, 
            fodd_exsist:exsist,
            food_rate:rate,
        })
        const save=await Food.save()
        if(save)
        {
            res.status(201).json({
                message:"محصول با موفقیت ثبت شد"
            })
        }
              else{
        clearImage(req.file)
                   const errors=new Error(" عملیات با خطا مواجه شد لطفا دوباره تلاش کنید")
            errors.status=422
            throw errors
       }
    } catch (error) {
        next(error)
    }
}
exports.upcate=async(req,res,next)=>{
    try {
         const userId=req.userId
        const {id,title,priority}=req.body

        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
    
    const findcategory=await category.findOne({_id:id})
    if(!findcategory){
        const error=new Error("دسته بندی پیدا نشد")
        error.status=422
        throw error
    }
    let imageUrl
    if(!req.file){
        imageUrl=findcategory.imageUrl
        console.log(23);
        
    }
    else{
        imageUrl=req.file.path
 console.log();
    }
   
    
   if(imageUrl!== findcategory.imageUrl){
   await clearImage(findcategory.imageUrl);
   console.log(imageUrl);
   
  }
  console.log(priority);
  
  findcategory.title=title==""?findcategory.title:title
  findcategory.priority=priority==""?findcategory.priority:priority
  findcategory.imageUrl=imageUrl
  const saveupdate=await findcategory.save()
  if(!saveupdate){
         
      clearImage(req.file)
      const errors=new Error(" عملیات با خطا مواجه شد لطفا دوباره تلاش کنید")
      errors.status=422
      throw errors
       
  }
  res.status(201).json({
    message:"دسته بندی با موفقیت  ویرایش شد"
  })
    } catch (error) {
       next(error) 
    }
}
exports.upfood=async(req,res,next)=>{
try {
   const userId=req.userId
        const {id,title,price,description,quantity,category,discount,exsist,rate}=req.body
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
         const findfood=await food.findOne({_id:id})
    if(!findfood){
        const error=new Error("غذا پیدا نشد")
        error.status=422
        throw error
    }
    let imageUrl
    if(!req.file){
        imageUrl=findfood.food_imageUrl
        console.log(23);
        
    }
    else{
        imageUrl=req.file.path

    }
  
    console.log(findfood.food_imageUrl);
    
   if(imageUrl!== findfood.food_imageUrl){
   await clearImage(findfood.food_imageUrl);
   console.log();
  }
  console.log(description);
  console.log(exsist);

   let finalprice
        if(!discount){
           
            
            finalprice=price
        }
      
        else{
         finalprice=(price-(price*discount/100))
        }
  findfood.food_title=title==""?findfood.food_title:title
  findfood.food_price=price==""?findfood.food_price:finalprice
  findfood.food_description=description==""?findfood.food_description:description
  findfood.food_quantity=quantity==""?findfood.food_quantity:quantity
  findfood.food_category=category==""?findfood.food_category:category
  findfood.food_discount=discount==""?findfood.food_discount:discount
  findfood.fodd_exsist=exsist==""?findfood.fodd_exsist:exsist
  findfood.food_rate=rate==null?findfood.food_rate:rate
  findfood.food_imageUrl=imageUrl
  const saveupdate=await findfood.save()
  if(!saveupdate){
          clearImage(req.file)
      const errors=new Error(" عملیات با خطا مواجه شد لطفا دوباره تلاش کنید")
      errors.status=422
      throw errors
  }
  console.log(saveupdate);
  
  res.status(200).json({
    message:"محصول با موفقیت ویرایش شد"
  })
} catch (error) {
  next(error)
}

}
//بخش داشبورد
exports.dashbord=async(req,res,next)=>{
    try {
      
        const userId=req.userId        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
        const startday= new Date()
        startday.setHours(0,0,0,0)
        const enddate=new Date()
        enddate.setHours(23,59,59,99)
        const food_count=await food.count()
        const user_count=await user.count()
        const factor_count=await factor.count()
        const comment_count=await comment.count()
        const findcomment=await comment.find({
            createdAt:{
                $gte:startday,
                $lte:enddate
            }

        })
        let message
        if(!findcomment){
            message="برای امروز کامنتی ثبت نشده"
        }
        else{
        message=findcomment
        }
        res.status(200).json({
            info:{      food_count:food_count,
            user_count:user_count,
            factor_count:factor_count,
            comment_count:comment_count==null?0:comment_count,},
            comments:{message:message}
            
        })
    } catch (error) {
        next(error)
    }
}
//بخش کاربر ها
exports.adduser=async(req,res,next)=>{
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
    const userId=req.userId
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
        const {name,lastname,phone,password,Rool} =req.body
        const fuser=await user.findOne({user_mobile:phone})
        if(fuser){
            const error=new Error("کاربر قبلا با این شماره صبت نام کرده")
            error.status=422
            throw error
        }
        let rool
        switch (Rool) {
            case "مشتری":
             rool=3   
                break;
        case "پیک":
             rool=2   
                break;
                case "صندوق دار":
             rool=1   
                break;
                case "مدیر":
             rool=0   
                break;
            default:
                
                break;
        }
        
        const premission=req.body.premission
        console.log(premission);
        
        const hashedPassword = await bcrypt.hash(password, 12)
        const User=new user({
         user_mobile:phone,
         user_firstname:name,
        user_lastname:lastname,
        user_rool:rool,
        user_password:hashedPassword,
        user_premission:premission
        })
        
        const save_user=await User.save()
        if(save_user)
        {
     res.status(200).json({
            message:"کاربر با موفقیت اضافه شد"
        })
        }
     
          const error=new Error(" عملیات با خطا مواجه شد لطفا دوباره تلاش کنید")
      errors.status=422
      throw error
} catch (error) {
    
    next(error)
}
}
exports.showuser=async (req,res,next)=>{
    try {
         const userId=req.userId
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
        const find=await user.find() 
     res.status(200).json({
        message:"کاربران پیدا شده:",
        User:find
     })
    } catch (error) {
        next(error)
    }
}
exports.updateuser=async(req,res,next)=>{
    try {
        const userId=req.userId
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
        const{id,name,lastname,phone,password,Rool}=req.body
        const f=await user.findOne({_id:id})
        console.log(f);
        
        if(!f){
               
      const errors=new Error(" عملیات با خطا مواجه شد لطفا دوباره تلاش کنید")
      errors.status=422
      throw errors
        }
        console.log("33");
        
        let rool=4
        switch (Rool) {
            case "مشتری":
             rool=3   
                break;
        case "پیک":
             rool=2   
                break;
                case "صندوق دار":
             rool=1   
                break;
                case "مدیر":
             rool=0   
                break;
            default:
                
                break;
        }
        
        const premission=req.body.premission
        console.log(rool);
        
        const hashedPassword =password==""? "":await bcrypt.hash(password, 12)
        f. user_mobile=phone==""?f.user_mobile:phone,
         f.user_firstname=name==""?f.user_firstname:name,
        f.user_lastname=lastname==""?f.user_lastname:lastname,
        f.user_rool=rool==4?f.user_rool:rool,
        f.user_password=hashedPassword==""?f.user_password:hashedPassword,
        f.user_premission=premission==""?f.user_premission:premission

        const save=await f.save()
        
        
        console.log(save);
        
        if(!save){
            const error=new Error(" عملیات با خطا مواجه شد لطفا دوباره تلاش کنید")
      errors.status=422
      throw error
        }
        res.status(200).json({
            message:"تغیرات با موفقیت اعمال شد"
        })
    } catch (error) {
        next(error)
    }
}
exports.delete_user=async(req,res,next)=>{
    try {
        const userId=req.userId
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
        const{id}=req.body
        const f=await user.findOne({_id:id})
        if(f.user_rool===0){
            const error=new Error("نمیتوانید کاربر مدیر را حذف کنید")
            error.status=422
            throw error
        }
        const deluser=await user.deleteOne({_id:id})
        if(!deluser){
            const error=new Error(" عملیات با خطا مواجه شد لطفا دوباره تلاش کنید")
      errors.status=422
      throw error
        }
        res.status(200).json({
            message:"عملیات با موفقیت اعمال شد"
        })
    } catch (error) {
        next(error)
    }
}
//اطلاعات رستوران
exports.addshopinfo=async(req,res,next)=>{
    try {
    //     shop_name:{type:String,required:true},
    // shop_logo:{type:String},
    // shop_opentime:{type:Number},
    // shop_closetime:{type:Number},
    // shop_social:[
    //     {
    //         social_medialink:{type:String},
    //         social_mediaicon:{type:String}
    //     }
    // ],
    // delivery_opentime:{type:Number},
    // delivery_closetime:{type:Number},
    // enamad:[{
    //         enamad_medialink:{type:String},
    //         enamad_mediaicon:{type:String}
    // }],
    // foter:{type:String},
    // location:{
    //     lat:{typeNumber,default:29.689755,required:true},
    //     lon:{type:Number,default:52.472127,required:true},
     
    // },
    // delivery_status:{type:Boolean,default:true},
    // delivery_payment_method:
    //     {
            // with_card:{type:Boolean,default:true},
            // with_cash:{type:Boolean,default:true},
            // online:{type:Boolean,default:true}
    //     }
    // ,
    // salon_status:{type:Boolean,default:true},
    // salon_payment_methode:        {
    //         with_card:{type:Boolean,default:true},
    //         with_cash:{type:Boolean,default:true},
    //         online:{type:Boolean,default:true}
    //     },
    // out_status:{type:Boolean,default:true},
    // out_payment_method:        {
    //         with_card:{type:Boolean,default:true},
    //         with_cash:{type:Boolean,default:true},
    //         online:{type:Boolean,default:true}
    //     },
    //     contact_us:
    //         {
             
    //             phone_nuber:{type:Number}
    //         }
    //    shop_social:[
    //     {
    //         social_medialink:{type:String},
    //         social_mediaicon:{type:String}
    //     }
    // ]
      

    
    const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
     
        
        
        // delivery_time:{type:Number},
        // salon_or_out_time:{type:Number},

          const {name,phone,foter,salon_time,delivery_time,open_time,close_time,
        delivery_opentime,delivery_closetime,enamadlink,delivery_status,salon_status,out_status,delivery_pay,out_pay,salon_pay,lat,lon}=req.body
        let{media_link}=req.body
        if(!req.files.logo){
            const error=new Error("لطفا لوگو  مجموعهد خود را بار گذاری کنید")
            error.status=422
            throw error
        }
        if(!req.files.enamad){
                const error=new Error("لطفا نماد اعتماد  مجموعهد خود را بار گذاری کنید")
            error.status=422
            throw error
        }
        let social_icon
        if(!req.files.social_icon){
            social_icon==""
        }
        media_link=JSON.parse(media_link)
        const social=[]
        social_icon=req.files.social_icon
             for (let i = 0; i < social_icon.length; i++) {
            const social_medialink=media_link.media_link[i].link
            const social_mediaicon=social_icon[i].path
                social.push({
                    social_medialink:social_medialink,
                    social_mediaicon:social_mediaicon
                })
            }
            console.log(social);
            
       
        
   const addinfo=new shopinfo({
    shop_name:name,
    shop_logo:req.files.logo[0].path,
    shop_opentime:open_time,
    shop_closetime:close_time,
    delivery_opentime:delivery_opentime,
    delivery_closetime:delivery_closetime,
    enamad:[{
            enamad_medialink:enamadlink,
            enamad_mediaicon:req.files.enamad[0].path
    }],
           shop_social:social,
    foter:foter,
    location:{
        lat:lat,
        lon:lon,
    },
    delivery_status:delivery_status,
    delivery_payment_method:{delivery_pay},
    salon_status:salon_status,
    salon_payment_methode:{salon_pay},
    out_status:out_status,
    out_payment_method:{out_pay},
        contact_us:
            {
             
                phone_nuber:phone
            },
            delivery_time:delivery_time,
            salon_or_out_time:salon_time

   })

    const saveinfo=await addinfo.save()
    if(!saveinfo){
        const error=new Error("مشکلی در ثبت اطلاعات به وجود امده لطفا دقایقی دیگر دوباره امتحان کنید")
        error.status=422
        clearImage(req.files.logo[0].path)
        clearImage(req.files.enamad[0].path)
        for (let index = 0; index < social_icon.length; index++) {
             clearImage(social_icon[index].path)
            
        }
        
        throw error
    }
      const count=await shopinfo.count()
        const findinfo=await shopinfo.find()
       console.log(count);
            if(count>1){ 
                let i=count
            console.log(findinfo[0].enamad[0].enamad_mediaicon);
         
            
       clearImage(findinfo[0].enamad[0].enamad_mediaicon)
        clearImage(findinfo[0].shop_logo)
        console.log(findinfo[0].shop_name);
        
        for (let index = 0; index < findinfo[0].shop_social.length; index++) {
             clearImage(findinfo[0].shop_social[index].social_mediaicon)
            console.log(findinfo[0].shop_social[index].social_mediaicon);
            
                    }
                   
                    
       await shopinfo.deleteOne({id:findinfo[0]._id})
}
        res.status(200).json({
            message:"ثبت اطلاعات با موفقیت انجام شد"
        })
      
    } catch (error) {
        next(error)
    }
}
//تایین محدوده پیک
exports.add_delivery=async(req,res,next)=>{
    try {
       const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        } 
        const delivery_count=await delivery.count()
        const{delivery_range,range}=req.body
     
        
        if(delivery_count===0){
               console.log(range);
            let totalsrange=[]
         for (let index = 0; index < range.length; index++) {
                totalsrange.push({
                     title:range[index].title,
                     min_range:range[index].min_range,
                     max_range:range[index].max_range,
                     price:range[index].price
                })
            }
                console.log(range);
                
            const add_delivery=new delivery({
                shop_deliveryrange:delivery_range,
                range:totalsrange
            })
            const savedelivery=await add_delivery.save()
            if(!savedelivery){
                const error=new Error("مشکلی در ثبت اطلاعات به وجود امده لطفا دقایقی دیگر دوباره امتحان کنید")
        error.status=422
        throw error
            }
            res.status(200).json({
                message:"اطلاعات با موفقیت ثبت شد"
            })
            
        
      
        }
        else{ const finddelivery=await delivery.find()
 
        console.log(finddelivery[0]);
        
        let totalrange=finddelivery[0].range
        console.log(totalrange);
        
         for (let index = 0; index < range.length; index++) {
                totalrange.push({
                     title:range[index].title,
                     min_range:range[index].min_range,
                     max_range:range[index].max_range,
                     price:range[index].price
                })
                console.log(index);
                
         }
        console.log(finddelivery[0].range);
        
        finddelivery[0].shop_deliveryrange=delivery_range==""?finddelivery[0].shop_deliveryrange:delivery_range
        finddelivery[0].range=range==""?finddelivery[0].range:totalrange
         const saveupdate=await finddelivery[0].save()
         if(!saveupdate){
                 
        const error=new Error("مشکلی در ثبت اطلاعات به وجود امده لطفا دقایقی دیگر دوباره امتحان کنید")
        error.status=422
        throw error
            }
         console.log(0);
         
           res.status(200).json({
                message:"اطلاعات با موفقیت بروز رسانی شد"
            })}
    } catch (error) {
        next(error)
    }
}
//سفارشات
exports.submitorder=async(req,res,next)=>{
    try {
         const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        } 
        const factor_code=req.body.factor_code
        const findfactor=await factor.findOne({factor_code:factor_code})
        if(findfactor&&findfactor.order_status!=="تایید شده و در حال اماده سازی"){
            findfactor.submit_by=userId
            findfactor.order_status="تایید شده و در حال اماده سازی"
            findfactor.factor_status=findfactor.factor_status!="پرداخت شده شده"?"پرداخت شده":findfactor.factor_status
            const save=await findfactor.save()
            if(save){
                res.status(200).json({
                    message:"تغیرات با موفقیت ذخیره شد"
                })
            }
            res.status(422).json({
                message:"مشکلی پیش امده"
            })

        }
        else{
               res.status(422).json({
                message:"مشکلی پیش امده"
            })
        }
    } catch (error) {
        next(error)
    }
}
exports.showfctor=async(req,res,next)=>{
    try {
         const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
        })
    }
      const startday= new Date()
        startday.setHours(0,0,0,0)
        const enddate=new Date()
        enddate.setHours(23,59,59,99)
    const find=await factor.find({         updatedAt:{
                $gte:startday,
                $lte:enddate
            }})
            
   let fctor=[]
           const time=await shopinfo.find()
               
             for (let index = 0; index < find.length; index++) {
               const User=await user.findById({_id:find[index].user})
               const compeletename=User.user_firstname+""+User.user_lastname
               const mobile=User.user_mobile
             
              
               const date=new Date( find[index].updatedAt)
               const newdate=new Date(date.getTime()+time[0].salon_or_out_time*60*1000)
               const hour=newdate.getHours().toString().padStart(2,'0')
               const mi=newdate.getMinutes().toString().padStart(2,'0')
               console.log(date.getMinutes());
           
               const handm=hour+":"+mi
               fctor.push({
                   name:compeletename,
                   mobile:mobile,
               
                   time:handm,
   factor:find[index]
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
exports.changefacorstatus=async(req,res,next)=>{
    try {
         const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
        })
    }
    const {code,status}=req.body
    const find=await factor.findOne({factor_code:code})

    if(find.order_type=="پیک"){
        if(status!="لغو"){
                    const error=new Error("در سفارشاتی که نوع تحویل سفارش به صورت پیک هست   تنها میتوانید ان هارا لغو کنید")
            error.status=422
            throw error
        }
        find.order_status=status
        const s=await find.save()
        res.status(200).json({
            message:"عملیات با موفقیت انجام شد"
        })
    }
    else{
          find.order_status=status
                  const save=await find.save()
                     res.status(200).json({
            message:"عملیات با موفقیت انجام شد"
        })
    }
    } catch (error) {
        next(error)
    }
}
exports.searchfactor=async(req,res,next)=>{
    try {
          const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
        })
    }
      const startday= new Date()
        startday.setHours(0,0,0,0)
        const enddate=new Date()
        enddate.setHours(23,59,59,99)
        const code=req.body.code
    const find=await factor.findOne({factor_code:code})
    if(!find){
        const error=new Error("فاکتوری با کد ارسال شده پیدا نشد")
        error.status=404
        throw error
    }
            
   let fctor=[]
           const time=await shopinfo.find()
               
          
               const u=await user.findById({_id:find.user})
               const compeletename=u.user_firstname+""+u.user_lastname
               const mobile=u.user_mobile
             
              
               const date=new Date( find.updatedAt)
               const newdate=new Date(date.getTime()+time[0].salon_or_out_time*60*1000)
               const hour=newdate.getHours().toString().padStart(2,'0')
               const mi=newdate.getMinutes().toString().padStart(2,'0')
               console.log(date.getMinutes());
           
               const handm=hour+":"+mi
               fctor.push({
                   name:compeletename,
                   mobile:mobile,
               
                   time:handm,
   factor:find
               })
   
          
                   res.status(200).json({
                
                       message:"سفارشات در حال ارسال",
                       fctor:fctor
                   })
    } catch (error) {
        next(error)
    }
}
//گزارش گیری
exports.report=async(req,res,next)=>{
    try {
         const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log("0000000000000000");
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
        })
    }
    const{sd,ed}=req.body
        const startDate = moment(sd, "jYYYY/jMM/jDD");
const endDate = moment(ed, "jYYYY/jMM/jDD");

let current = startDate.clone();
console.log(5);

 let cash=0
                let with_cash=0
                let card=0
                let with_card=0
                let onprice=0
                let online=0
                let totalprice=0
                let salon=0
                let salon_factor=0
                 let out=0
                 let count=0
                let out_factor=0
                 let delivery=0
                let delivery_factor=0
                let report={ with_card:with_card,
                        card:card,
                        with_cash:with_cash,
                        cash:cash,
                        online:online,
                        online_price:onprice,
                        salon:salon,
                        salon_factor:salon_factor,
                        out:out,
                        out_factor:out_factor,
                        delivery:delivery,
                        delivery_factor:delivery_factor

                    }
const foodReport = {};


const findf=await factor.find({updatedAt:{$gte:startDate
    ,$lte:endDate},factor_status:"پرداخت شده"})
 count=findf.length

    // حلقه روی همه فاکتورها
for (let i = 0; i < findf.length; i++) {
    
switch (findf[i].payment_method) {
                    case "کارتخان":
                        with_card++
                        card+=findf[i].totalprice
                        break;
                     case "نقدی":
                        with_cash ++
                        cash+=findf[i].totalprice
                        break;
                          case "پرداخت انلاین":
                        online++
                        onprice+=findf[i].totalprice
                        break;
                    default:
                        break;
                   }
                   switch (findf[i].order_type) {
                    case "سالون":
                        salon++
                        salon_factor+=findf[i].totalprice
                        break;
                     case "پیک":
                        delivery ++
                        delivery_factor+=findf[i].totalprice
                        break;
                          case "بیرون بر":
                        out++
                        out_factor+=findf[i].totalprice
                        break;
                    default:
                        break;
                   }
                    totalprice+=findf[i].totalprice
                     report={ with_card:with_card,
                        card:card,
                        with_cash:with_cash,
                        cash:cash,
                        online:online,
                        online_price:onprice,
                        salon:salon,
                        salon_factor:salon_factor,
                        out:out,
                        out_factor:out_factor,
                        delivery:delivery,
                        delivery_factor:delivery_factor
                    }
  const invoice = findf[i];

  // حلقه روی همه آیتم‌های هر فاکتور
  for (let j = 0; j < invoice.factor_detail.length; j++) {
    const item = invoice.factor_detail[j];
    const name = item.name;
    const quantity = item.quantity;
    const price = item.tprice;

    // اگر این غذا هنوز تو گزارش نیست، اضافه اش کن
    if (!foodReport[name]) {
      foodReport[name] = {
        totalQuantity: 0,
        totalPrice: 0
      };
    }

    // تعداد و مبلغ فروش رو اضافه کن
    foodReport[name].totalQuantity += quantity;
    foodReport[name].totalPrice += price;
  }
  
}
const dailyrep={}
while (current.isSameOrBefore(endDate, "day")) {
    console.log(2);
    
  const dayStart = current.clone().startOf("day").toDate();
  const dayEnd = current.clone().endOf("day").toDate();
  const date=moment(dayEnd).format("jYYYY/jMM/jDD")
  console.log(date);
  
const find=await factor.find({updatedAt:{$gte:dayStart
    ,$lte:dayEnd},factor_status:"پرداخت شده"})
    let t=0
    for (let index = 0; index < find.length; index++) {

 t+=find[index].totalprice
    }
        
         if (!dailyrep[date]) {
      dailyrep[date] = {
     daily_sell:0,
     daily_order:0
      };
    }  
    dailyrep[date].daily_sell+=t
    dailyrep[date].daily_order=find.length
  current.add(1, "day");
}

console.log("تعداد روزهای فعال:",dailyrep);
console.log(report);
res.status(200).json({
    totalreportmessage:"گزارشات کلی",
    treport:{
        report:report,
        foodReport:foodReport,
        totalprice:totalprice,
        count:count
    },
    dailyreportmessahe:"گزارش عملکرد هر روز",
    dreport:{
        dailyrep:dailyrep
    }
})
    } catch (error) {
        next(error)
    }
}
//بخشدپنل پیک در صفحه ادمین
exports.deliveryguypanel=async(req,res,next)=>{
    try {
        const userId=req.userId
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
            })
        }
        const finddelivery=await user.find({user_rool:2})
        if(finddelivery.length<1){
            res.status(200).json({
                message:"هنوز پیک ثبت نشده"
            })
        }
        res.status(200).json({
            message:"پیک های ثبت شده:",
            delivery:finddelivery
        })
    } catch (error) {
        next(error)
    }
}
exports.dailyjob=async(req,res,next)=>{
    try { const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
        })
    }
        
                            const startday= new Date()
        startday.setHours(0,0,0,0)
        const enddate=new Date()
        enddate.setHours(23,59,59,99)
                        let cash=0
                        let with_cash=0
                        let card=0
                        let with_card=0
                        let onprice=0
                        let online=0
                        let totalprice=0
                        let delivery_price=0
                        let proce=[]
                        const find=await factor.find({updatedAt:{$gte:startday,$lte:enddate}})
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
                            proce.push({
                                with_card:with_card,
                                card:card,
                                with_cash:with_cash,
                                cash:cash,
                                online:online,
                                online_price:onprice
                            })
                        }
                        res.status(200).json({
                            message:"عملکرد امروز پیک",
                            proce:proce,
                            totalprice:totalprice,
                            delivery_price:delivery_price
        
                        })
    } catch (error) {
        next
    }
}
exports.checkdelivery=async(req,res,next)=>{
    try {const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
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
                        let proce={with_card:with_card,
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
                            proce={with_card:with_card,
                                card:card,
                                with_cash:with_cash,
                                cash:cash,
                                online:online,
                                online_price:onprice}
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
//بخ نظرات
exports.submit_comment=async(req,res,next)=>{
    try {
        const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
        })
    }
    const coment_id=req.body.id
    const findcomment=await comment.findOne({_id:coment_id})
if(!findcomment)
{     res.status(422).json({
                  message:"متسفانه مشکلی در این بخش به وجود امده لطفا دقایق دیگر دوباره تلاش کنید"
                })
            }
              if(findcomment.comment_status===true){
                res.status(422).json({
                    message:"این نظر قبلا تایید شده"
                })
            }
            findcomment.comment_status=true
            const save=await findcomment.save()
            if(!save){
                res.status(422).json({
                  message:"متسفانه مشکلی در این بخش به وجود امده لطفا دقایق دیگر دوباره تلاش کنید"
                })
            }
            res.status(200).json({
                message:"عملیات با موفقیت انجام شد"
            })
    } catch (error) {
        next(error)
    }
}
exports.answer_comment=async(req,res,next)=>{
    try {
          const userId=req.userId
        
        const finduser=await user.findOne({_id:userId})
        if(!finduser){
            res.status(422).json({
                message:"کاربر پیدا  نشد"
            })
        }
        console.log(finduser.user_rool);
        
        if((finduser.user_rool!=0)&&(finduser.user_rool!=1))
        {
               res.status(422).json({
                message:"شما اجازه دسترسی به این بخش نداریر"
        })
    }
    const {id,text}=req.body
    const findcomment=comment.findOne({_id:id})
    if(!findcomment)
{     res.status(422).json({
                  message:"متسفانه مشکلی در این بخش به وجود امده لطفا دقایق دیگر دوباره تلاش کنید"
                })
            }
            if(findcomment.comment_status===false){
                res.status(422).json({
                    message:"برای پاسخ دادن به نظر ابتدا باید دظر را تایید کنید"
                })
            }
           const finda=await answer.findOne({usercomment:id})
           if(finda){
               res.status(422).json({
                    message:"برای این نظر قبلا بازخورد ثبت شده است"
                })
                return
           }
            const answers=new answer({
               text:text,
               usercomment:id
            })
            const save=await answers.save()
   if(!save){
                res.status(422).json({
                  message:"متسفانه مشکلی در این بخش به وجود امده لطفا دقایق دیگر دوباره تلاش کنید"
                })
              }
              res.status(200).json({
                message:"نظر شما با موفقیت ثبت شد "
              })
    } catch (error) {
        next(error)
    }
}
const clearImage = async (filePath) => {
  const filepath = path.join(__dirname, "..", filePath);
console.log(filepath);

  if (await fs.existsSync(filepath)) {
    await fs.unlinkSync(filepath, (err) => {
      throw err;
    });

    console.log("Image deleted successfully");
  }else{
    console.log("Image not found");
  }
  
};