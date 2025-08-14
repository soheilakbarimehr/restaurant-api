const multer=require("multer")
const storage = multer.diskStorage({

    destination: function (req, file, cb) {
      cb(null, 'images/') // change the destination folder as per your requirement
    },
    filename: function (req, file, cb) {
      cb(null,"image"+Date.now()+'.jpg')
    }
  })
  
  const fileFilter = function (req, file, cb) {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png' || file.mimetype === 'image/jpg') {
      cb(null, true);
    }
    else {
      cb(new Error('فایل باید از نوع تصویر باشد!'), false);
    }
  };
  
  
  const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter
  });
  module.exports=upload