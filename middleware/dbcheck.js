const mongoose=require("mongoose")
const checkconnection=async (req,res,next)=>{
try {
   const check= await mongoose.connect("mongodb://localhost:27017/restorant")
    if(check){
            console.log("connect to db")

    }
    else{
        const errors=new Error("سرور مشکل داره")
        errors.statuscode=500
        throw errors
    }
} catch (error) {
    console.log(error)
}


}
module.exports={checkconnection}