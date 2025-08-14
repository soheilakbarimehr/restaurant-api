const jwt=require("jsonwebtoken")
module.exports=(req,res,next)=>{try {
       const authHeader = req.get("Authorization");
       console.log(authHeader);
       
       if(!authHeader){
        const error=new Error("ابتدا باید وارد حساب خود شوید")
        error.statuscode=401
        throw error
       }
        const token = authHeader.split(" ")[1];
        let decodedToken;
        try{
            decodedToken=jwt.verify(token,"a")
        }
        catch(error){
             error.statusCode = 500;
             throw error;
        }
        
  if (!decodedToken) {
    const error = new Error("مشکلی در احراز هویت پیش امده لطفا لحظاتی دیگر دوباره  وارد شوید");
    error.status = 401;
    throw error;
  }
  req.userId = decodedToken.userId;
  console.log(decodedToken.userId);
  
next()
 
} catch (error) {
    if(error.statuscode==="")
        statuscode=500 
    next(error)
}
  
}