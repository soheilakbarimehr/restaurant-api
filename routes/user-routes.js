const express=require("express")
const contorollers=require("../controllers/user")
const{ body }=require("express-validator")
const jwtmid=require("../middleware/jwtverify")
const { route } = require("./admin-rout")
const router=express.Router()

/**
 * @swagger
 * /:
 *   get:
 *     summary: Get all available food items
 *     description: Retrieve a list of all food items available in the restaurant
 *     tags: [Food]
 *     responses:
 *       200:
 *         description: List of food items retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   price:
 *                     type: number
 *                   description:
 *                     type: string
 *                   category:
 *                     type: string
 *                   image:
 *                     type: string
 */
router.get("/",contorollers.showfood),

/**
 * @swagger
 * /shoping_card:
 *   get:
 *     summary: Get user's shopping cart
 *     description: Retrieve the current user's shopping cart items
 *     tags: [Shopping Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Shopping cart retrieved successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/shoping_card",jwtmid,contorollers.shopingcard)

/**
 * @swagger
 * /signin:
 *   post:
 *     summary: Send verification code for sign in
 *     description: Send a verification code to the provided phone number for user authentication
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phone
 *             properties:
 *               phone:
 *                 type: string
 *                 description: Phone number (11 digits starting with 09)
 *                 pattern: '^09\\d{9}$'
 *                 example: "09123456789"
 *     responses:
 *       200:
 *         description: Verification code sent successfully
 *       400:
 *         description: Invalid phone number format
 */
router.post("/signin",[
    body("phone").exists().isLength({min:11,max:11}).matches(/^09\d{9}$/)
],contorollers.singin)

/**
 * @swagger
 * /verification:
 *   post:
 *     summary: Verify phone number with code
 *     description: Verify the phone number using the received verification code
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phone
 *               - code
 *             properties:
 *               phone:
 *                 type: string
 *                 description: Phone number
 *               code:
 *                 type: string
 *                 description: Verification code
 *     responses:
 *       200:
 *         description: Phone number verified successfully
 *       400:
 *         description: Invalid verification code
 */
router.post("/verification",contorollers.verificaton)

/**
 * @swagger
 * /signup:
 *   post:
 *     summary: Register new user
 *     description: Create a new user account with the provided information
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Validation error or user already exists
 */
router.post("/signup",[
    body("user_firstname").trim().isLength({min:3,max:20}).custom((value)=>{
        if(!/^[\u0600-\u06FF\s]+$/.test(value)){
            console.log(value);
            
        throw new Error("نام و نام خانوادگی فقط باید با حروف فارسی باشد")
        }
    }),
    body("user_lastname").trim().isLength({min:3,max:20}).custom((value)=>{
        if(!/^[\u0600-\u06FF\s]+$/.test(value)){
            console.log(value);
        throw new Error("نام و نام خانوادگی فقط باید با حروف فارسی باشد")
        }
    }),
    body("user_password").trim().isLength({min:8,max:32}).withMessage("رمز عبور باید  حداقل هشت کارکتر باشد").custom((value)=>{
        if(!/^[A-Za-z0-9]+$/.test(value)){
         console.log(value);
        throw new Error("رمز عبور تنها باید شامل حروف انگلیسی و اعداد باشد")
       
        
        }
    })
],contorollers.signinuser)

/**
 * @swagger
 * /login:
 *   post:
 *     summary: User login
 *     description: Authenticate user with phone number and password
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phone
 *               - password
 *             properties:
 *               phone:
 *                 type: string
 *                 description: Phone number (11 digits starting with 09)
 *                 pattern: '^09\\d{9}$'
 *               password:
 *                 type: string
 *                 description: User password (7-32 characters)
 *                 minLength: 7
 *                 maxLength: 32
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   description: JWT authentication token
 *       401:
 *         description: Invalid credentials
 */
router.post("/login",[
   body("phone").exists().withMessage("شماره تلفن نمیتواند خالی باشد").isLength({min:11,max:11}).withMessage("شماره وارد شده معتبر نیست").matches(/^09\d{9}$/).withMessage("شماره وارد شده معتبر نیست")
   .custom((value)=>{
        if(!/^[0-9]+$/.test(value)){
         console.log(value);
        throw new Error("شماره تلفن فقط باید  به صورت عدد باشد")
       
        
        }
        }
    )
   ,
   body("password").trim().isLength({min:7,max:32}).withMessage("رمز عبور باید  حداقل هشت کارکتر باشد").custom((value)=>{
        if(!/^[A-Za-z0-9]+$/.test(value)){
         console.log(value);
        throw new Error("رمز عبور تنها باید شامل حروف انگلیسی و اعداد باشد")
       
        
        }
    })
],contorollers.login)

/**
 * @swagger
 * /forgetpassword:
 *   post:
 *     summary: Request password reset
 *     description: Send a verification code to reset the user's password
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phone
 *             properties:
 *               phone:
 *                 type: string
 *                 description: Phone number (11 digits starting with 09)
 *                 pattern: '^09\\d{9}$'
 *     responses:
 *       200:
 *         description: Password reset code sent successfully
 *       400:
 *         description: Invalid phone number
 */
router.post("/forgetpassword",[
    body("phone").exists().withMessage("شماره تلفن نمیتواند خالی باشد").isLength({min:11,max:11}).withMessage("شماره وارد شده معتبر نیست").matches(/^09\d{9}$/).withMessage("شماره وارد شده معتبر نیست")
   .custom((value)=>{
        if(!/^[0-9]+$/.test(value)){
         console.log(value);
        throw new Error("شماره تلفن فقط باید  به صورت عدد باشد")
       
        
        }
        }),
],contorollers.forgetpassword)

/**
 * @swagger
 * /newpassword:
 *   post:
 *     summary: Set new password
 *     description: Set a new password for the user account
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phone
 *               - password
 *             properties:
 *               phone:
 *                 type: string
 *                 description: Phone number (11 digits starting with 09)
 *                 pattern: '^09\\d{9}$'
 *               password:
 *                 type: string
 *                 description: New password (7-32 characters)
 *                 minLength: 7
 *                 maxLength: 32
 *     responses:
 *       200:
 *         description: Password updated successfully
 *       400:
 *         description: Invalid input data
 */
router.post("/newpassword",[
   body("phone").exists().withMessage("شماره تلفن نمیتواند خالی باشد").isLength({min:11,max:11}).withMessage("شماره وارد شده معتبر نیست").matches(/^09\d{9}$/).withMessage("شماره وارد شده معتبر نیست")

   ,
   body("password").trim().isLength({min:7,max:32}).withMessage("رمز عبور باید  حداقل هشت کارکتر باشد").custom((value)=>{
        if(!/^[A-Za-z0-9]+$/.test(value)){
         console.log(value);
        throw new Error("رمز عبور تنها باید شامل حروف انگلیسی و اعداد باشد")
       
        
        }
    })
],contorollers.newpassword)

/**
 * @swagger
 * /loc:
 *   get:
 *     summary: Find location and add address
 *     description: Find location based on coordinates and add it to user's addresses
 *     tags: [Address]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Address'
 *     responses:
 *       200:
 *         description: Address added successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       400:
 *         description: Invalid address data
 */
router.get("/loc",[
    body("link2").exists().withMessage("لطفا موقیت مکانی خود را وارد کنید")
  ,
    body("address_title").exists().withMessage("لطفا عنوان ادرس را وارد کنید"),
    body("address_detail").exists().withMessage("لطفا جزییات ادرس را وارد کنید")
],jwtmid,contorollers.findlink)

/**
 * @swagger
 * /s:
 *   get:
 *     summary: Get single food item
 *     description: Retrieve details of a specific food item
 *     tags: [Food]
 *     parameters:
 *       - in: query
 *         name: id
 *         schema:
 *           type: string
 *         description: Food item ID
 *     responses:
 *       200:
 *         description: Food item details retrieved successfully
 *       404:
 *         description: Food item not found
 */
router.get("/s",contorollers.singlefood)

/**
 * @swagger
 * /add_comment:
 *   post:
 *     summary: Add comment to food item
 *     description: Add a comment and rating for a specific food item
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Comment'
 *     responses:
 *       201:
 *         description: Comment added successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/add_comment",jwtmid,contorollers.add_comment)

/**
 * @swagger
 * /submitorder:
 *   post:
 *     summary: Submit food order
 *     description: Submit a new food order with selected items
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - items
 *               - address
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     foodId:
 *                       type: string
 *                     quantity:
 *                       type: number
 *               address:
 *                 type: string
 *                 description: Delivery address ID
 *     responses:
 *       201:
 *         description: Order submitted successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/submitorder",jwtmid,contorollers.sunmitorder)

/**
 * @swagger
 * /user_address:
 *   post:
 *     summary: Add user address
 *     description: Add a new address to the user's address list
 *     tags: [Address]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Address'
 *     responses:
 *       201:
 *         description: Address added successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/user_address",jwtmid,contorollers.useraddress)

/**
 * @swagger
 * /update_address:
 *   post:
 *     summary: Update user address
 *     description: Update an existing address in the user's address list
 *     tags: [Address]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - address
 *               - link2
 *               - address_title
 *               - address_detail
 *             properties:
 *               address:
 *                 type: string
 *                 description: Address ID to update
 *               link2:
 *                 type: string
 *                 description: Location coordinates
 *               address_title:
 *                 type: string
 *                 description: Address title
 *               address_detail:
 *                 type: string
 *                 description: Detailed address
 *     responses:
 *       200:
 *         description: Address updated successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       404:
 *         description: Address not found
 */
router.post("/update_address",jwtmid,[ body("link2").exists().withMessage("لطفا موقیت مکانی خود را وارد کنید")
  ,
  body("address").exists().withMessage("درخاست نا معتبر"),
    body("address_title").exists().withMessage("لطفا عنوان ادرس را وارد کنید"),
    body("address_detail").exists().withMessage("لطفا جزییات ادرس را وارد کنید")],contorollers.update_address)

/**
 * @swagger
 * /delete_address:
 *   delete:
 *     summary: Delete user address
 *     description: Remove an address from the user's address list
 *     tags: [Address]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - address
 *             properties:
 *               address:
 *                 type: string
 *                 description: Address ID to delete
 *     responses:
 *       200:
 *         description: Address deleted successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       404:
 *         description: Address not found
 */
    router.delete("/delete_address",jwtmid,[  body("address").exists().withMessage("درخاست نا معتبر"),
],contorollers.delete_address)

/**
 * @swagger
 * /userpanel:
 *   get:
 *     summary: Get user panel data
 *     description: Retrieve user profile information, orders, and addresses
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User panel data retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 user:
 *                   type: object
 *                   properties:
 *                     user_firstname:
 *                       type: string
 *                     user_lastname:
 *                       type: string
 *                     phone:
 *                       type: string
 *                 orders:
 *                   type: array
 *                   items:
 *                     type: object
 *                 addresses:
 *                   type: array
 *                   items:
 *                     type: object
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/userpanel",jwtmid,contorollers.userpanel)
module.exports=router