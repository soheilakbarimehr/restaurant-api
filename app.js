const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./swagger');
const comment=require("./models/comment")
const delivery=require("./routes/delivery")
const app = express();
const userroute=require("./routes/user-routes")
const checkdb=require("./middleware/dbcheck")
const multer=require("multer")
const upload=require("./middleware/upload")
const { error } = require('console');
const adminrout=require("./routes/admin-rout");
const { hostname } = require('os');
require("dotenv").config()
const database_url=process.env.database_url
const port=process.env.port

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

app.use(bodyParser.json());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, PATCH"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});
app.use("/images",express.static(path.join(__dirname,"images")))
app.use("",userroute)
app.use("/admin",adminrout)
app.use("/delivery",delivery)
app.use((error,req,res,next)=>{
    console.log(error);
  const status = error.status || 500;
  const message = error.message;  
  res.status(status).json({ message: message });
})
mongoose.connect(database_url)
    .then(result => {
        console.log("connect")
     
        
    })
    .catch(
        err=>{
            console.log(err);
        }
    )
console.log(database_url);

// checkdb.checkconnection()
    const server=app.listen(port, () => {
            console.log(hostname);
      })
      const io=require("./socket").init(server);
      io.on("connection",()=>{
          console.log("hostname");
      })
        