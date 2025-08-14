const axios=require("axios")
const { json } = require("body-parser")
const { application } = require("express")
exports.sendsms=async ({bodyId,to,args}) =>{
const data={bodyId,to,args}
try {
    console.log(args);
    
    
    const response=await axios.post("https://console.melipayamak.com/api/send/shared/0bec87a729d24cb7b5f058fdf3721c91",
        data,
        {headers:{
            'Content-Type':'application/json',
          
        }}
        )
    return response.data
} catch (error) {
    throw error
}
}
