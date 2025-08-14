const express=require("express")
const controller=require("../controllers/admin")
const {body}=require("express-validator")
const jwtmid=require("../middleware/jwtverify")
const upload=require("../middleware/upload")
const router=express.Router()

/**
 * @swagger
 * /admin/add_category:
 *   post:
 *     summary: Add new food category
 *     description: Create a new food category with image upload
 *     tags: [Admin - Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - image
 *             properties:
 *               name:
 *                 type: string
 *                 description: Category name
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Category image
 *     responses:
 *       201:
 *         description: Category created successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       400:
 *         description: Invalid input data
 */
router.post("/add_category",jwtmid,upload.single("image"),controller.addcategory)

/**
 * @swagger
 * /admin/add_food:
 *   post:
 *     summary: Add new food item
 *     description: Create a new food item with image upload
 *     tags: [Admin - Food]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - category
 *               - image
 *             properties:
 *               name:
 *                 type: string
 *                 description: Food item name
 *               price:
 *                 type: number
 *                 description: Food item price
 *               description:
 *                 type: string
 *                 description: Food item description
 *               category:
 *                 type: string
 *                 description: Category ID
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Food item image
 *     responses:
 *       201:
 *         description: Food item created successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/add_food",jwtmid,upload.single("image"),controller.add_food)

/**
 * @swagger
 * /admin/update_category:
 *   post:
 *     summary: Update food category
 *     description: Update an existing food category with optional image
 *     tags: [Admin - Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - categoryId
 *             properties:
 *               categoryId:
 *                 type: string
 *                 description: Category ID to update
 *               name:
 *                 type: string
 *                 description: New category name
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: New category image
 *     responses:
 *       200:
 *         description: Category updated successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       404:
 *         description: Category not found
 */
router.post("/update_category",jwtmid,upload.single("image"),controller.upcate)

/**
 * @swagger
 * /admin/update_food:
 *   post:
 *     summary: Update food item
 *     description: Update an existing food item with optional image
 *     tags: [Admin - Food]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - foodId
 *             properties:
 *               foodId:
 *                 type: string
 *                 description: Food item ID to update
 *               name:
 *                 type: string
 *                 description: New food item name
 *               price:
 *                 type: number
 *                 description: New food item price
 *               description:
 *                 type: string
 *                 description: New food item description
 *               category:
 *                 type: string
 *                 description: New category ID
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: New food item image
 *     responses:
 *       200:
 *         description: Food item updated successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       404:
 *         description: Food item not found
 */
router.post("/update_food",jwtmid,upload.single("image"),controller.upfood)

/**
 * @swagger
 * /admin/add_user:
 *   post:
 *     summary: Add new user
 *     description: Create a new user account (admin only)
 *     tags: [Admin - Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phone
 *               - name
 *               - lastname
 *               - password
 *             properties:
 *               phone:
 *                 type: string
 *                 description: Phone number (11 digits starting with 09)
 *                 pattern: '^09\\d{9}$'
 *               name:
 *                 type: string
 *                 description: User first name (Persian characters only)
 *                 minLength: 3
 *                 maxLength: 20
 *               lastname:
 *                 type: string
 *                 description: User last name (Persian characters only)
 *                 minLength: 3
 *                 maxLength: 20
 *               password:
 *                 type: string
 *                 description: User password (8-32 characters)
 *                 minLength: 8
 *                 maxLength: 32
 *     responses:
 *       201:
 *         description: User created successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       400:
 *         description: Validation error
 */
router.post("/add_user",
    [  body("phone").exists().withMessage("شماره تلفن نمیتواند خالی باشد").isLength({min:11,max:11}).withMessage("شماره وارد شده معتبر نیست").matches(/^09\d{9}$/).withMessage("شماره وارد شده معتبر نیست")
   .custom((value)=>{
        if(!/^[0-9]+$/.test(value)){
         console.log(value);
        throw new Error("شماره تلفن فقط باید  به صورت عدد باشد")
       
        
        }
        }
    )
   ,
        body("name").trim().exists().withMessage("وارد کردن نام اجباریست").isLength({min:3,max:20}).custom((value)=>{
        if(!/^[\u0600-\u06FF\s]+$/.test(value)){
            console.log(q);
            
        throw new Error("نام و نام خانوادگی فقط باید با حروف فارسی باشد")
        }
    }),
    body("lastname").trim().isLength({min:3,max:20}).custom((value)=>{
        if(!/^[\u0600-\u06FF\s]+$/.test(value)){
            console.log(value);
        throw new Error("نام و نام خانوادگی فقط باید با حروف فارسی باشد")
        }
    }),
    body("password").trim().isLength({min:8,max:32}).withMessage("رمز عبور باید  حداقل هشت کارکتر باشد").custom((value)=>{
        if(!/^[A-Za-z0-9]+$/.test(value)){
         console.log(value);
        throw new Error("رمز عبور تنها باید شامل حروف انگلیسی و اعداد باشد")
       
        
        }
    })
],jwtmid,controller.adduser)

/**
 * @swagger
 * /admin/add_info:
 *   post:
 *     summary: Add shop information
 *     description: Add or update shop information with logo and certificates
 *     tags: [Admin - Shop Info]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               shop_name:
 *                 type: string
 *                 description: Shop name
 *               description:
 *                 type: string
 *                 description: Shop description
 *               logo:
 *                 type: string
 *                 format: binary
 *                 description: Shop logo
 *               enamad:
 *                 type: string
 *                 format: binary
 *                 description: Enamad certificate
 *               social_icon:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Social media icons (max 3)
 *     responses:
 *       200:
 *         description: Shop information updated successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/add_info",jwtmid,upload.fields([{name:"logo",maxCount:1},{name:"enamad",maxCount:1},{name:"social_icon",maxCount:3}]),controller.addshopinfo)

/**
 * @swagger
 * /admin/add_deliveryinfo:
 *   post:
 *     summary: Add delivery information
 *     description: Add delivery settings and information
 *     tags: [Admin - Delivery]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               delivery_fee:
 *                 type: number
 *                 description: Delivery fee
 *               delivery_radius:
 *                 type: number
 *                 description: Delivery radius in kilometers
 *               delivery_time:
 *                 type: number
 *                 description: Estimated delivery time in minutes
 *     responses:
 *       200:
 *         description: Delivery information added successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/add_deliveryinfo",jwtmid,controller.add_delivery)

/**
 * @swagger
 * /admin/updateuser:
 *   post:
 *     summary: Update user information
 *     description: Update existing user information
 *     tags: [Admin - Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *             properties:
 *               userId:
 *                 type: string
 *                 description: User ID to update
 *               name:
 *                 type: string
 *                 description: New user first name
 *               lastname:
 *                 type: string
 *                 description: New user last name
 *               phone:
 *                 type: string
 *                 description: New phone number
 *     responses:
 *       200:
 *         description: User updated successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       404:
 *         description: User not found
 */
router.post("/updateuser",jwtmid,controller.updateuser)

/**
 * @swagger
 * /admin/delete_user:
 *   post:
 *     summary: Delete user
 *     description: Delete a user account
 *     tags: [Admin - Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *             properties:
 *               userId:
 *                 type: string
 *                 description: User ID to delete
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       404:
 *         description: User not found
 */
router.post("/delete_user",jwtmid,controller.delete_user)

/**
 * @swagger
 * /admin/subnit_factor:
 *   post:
 *     summary: Submit order factor
 *     description: Submit and process an order factor
 *     tags: [Admin - Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *             properties:
 *               orderId:
 *                 type: string
 *                 description: Order ID to submit
 *     responses:
 *       200:
 *         description: Order factor submitted successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/subnit_factor",jwtmid,controller.submitorder)

/**
 * @swagger
 * /admin/change_factor_status:
 *   post:
 *     summary: Change order status
 *     description: Change the status of an order factor
 *     tags: [Admin - Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *               - status
 *             properties:
 *               orderId:
 *                 type: string
 *                 description: Order ID
 *               status:
 *                 type: string
 *                 description: New order status
 *                 enum: [pending, confirmed, preparing, ready, delivered, cancelled]
 *     responses:
 *       200:
 *         description: Order status changed successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/change_factor_status",jwtmid,controller.changefacorstatus)

/**
 * @swagger
 * /admin/search_factor:
 *   post:
 *     summary: Search orders
 *     description: Search for orders based on criteria
 *     tags: [Admin - Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone:
 *                 type: string
 *                 description: Customer phone number
 *               status:
 *                 type: string
 *                 description: Order status
 *               date_from:
 *                 type: string
 *                 format: date
 *                 description: Start date for search
 *               date_to:
 *                 type: string
 *                 format: date
 *                 description: End date for search
 *     responses:
 *       200:
 *         description: Search results retrieved successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/search_factor",jwtmid,controller.searchfactor)

/**
 * @swagger
 * /admin/report:
 *   post:
 *     summary: Generate report
 *     description: Generate various reports for the restaurant
 *     tags: [Admin - Reports]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - report_type
 *             properties:
 *               report_type:
 *                 type: string
 *                 description: Type of report to generate
 *                 enum: [sales, orders, users, food]
 *               date_from:
 *                 type: string
 *                 format: date
 *                 description: Start date for report
 *               date_to:
 *                 type: string
 *                 format: date
 *                 description: End date for report
 *     responses:
 *       200:
 *         description: Report generated successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/report",jwtmid,controller.report)

/**
 * @swagger
 * /admin/submit_comment:
 *   post:
 *     summary: Submit comment for approval
 *     description: Submit a comment for admin approval
 *     tags: [Admin - Comments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - commentId
 *               - approved
 *             properties:
 *               commentId:
 *                 type: string
 *                 description: Comment ID to approve/reject
 *               approved:
 *                 type: boolean
 *                 description: Whether to approve the comment
 *     responses:
 *       200:
 *         description: Comment status updated successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/submit_comment",jwtmid,controller.submit_comment)

/**
 * @swagger
 * /admin/answer_comment:
 *   post:
 *     summary: Answer customer comment
 *     description: Add an admin response to a customer comment
 *     tags: [Admin - Comments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - commentId
 *               - answer
 *             properties:
 *               commentId:
 *                 type: string
 *                 description: Comment ID to answer
 *               answer:
 *                 type: string
 *                 description: Admin response to the comment
 *     responses:
 *       200:
 *         description: Comment answered successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.post("/answer_comment",jwtmid,controller.answer_comment)

/**
 * @swagger
 * /admin/check_delivery:
 *   get:
 *     summary: Check delivery status
 *     description: Check the status of delivery services
 *     tags: [Admin - Delivery]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Delivery status retrieved successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/check_delivery",jwtmid,controller.checkdelivery)

/**
 * @swagger
 * /admin/show_food:
 *   get:
 *     summary: Get all food items
 *     description: Retrieve all food items for admin management
 *     tags: [Admin - Food]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Food items retrieved successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/show_food",jwtmid,controller.show_food)

/**
 * @swagger
 * /admin/show_cate:
 *   get:
 *     summary: Get all categories
 *     description: Retrieve all food categories for admin management
 *     tags: [Admin - Categories]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/show_cate",jwtmid,controller.show_cate)

/**
 * @swagger
 * /admin/showfactor:
 *   get:
 *     summary: Get all orders
 *     description: Retrieve all orders for admin management
 *     tags: [Admin - Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Orders retrieved successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/showfactor",jwtmid,controller.showfctor)

/**
 * @swagger
 * /admin/show_delivery:
 *   get:
 *     summary: Get delivery panel
 *     description: Retrieve delivery management panel data
 *     tags: [Admin - Delivery]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Delivery panel data retrieved successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/show_delivery",jwtmid,controller.deliveryguypanel)

/**
 * @swagger
 * /admin/show_user:
 *   get:
 *     summary: Get all users
 *     description: Retrieve all users for admin management
 *     tags: [Admin - Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users retrieved successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/show_user",jwtmid,controller.showuser)

/**
 * @swagger
 * /admin/dashbord:
 *   get:
 *     summary: Get admin dashboard
 *     description: Retrieve admin dashboard statistics and data
 *     tags: [Admin - Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard data retrieved successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/dashbord",jwtmid,controller.dashbord)

/**
 * @swagger
 * /admin/deliver_dailyjob:
 *   get:
 *     summary: Get delivery daily jobs
 *     description: Retrieve daily delivery job assignments
 *     tags: [Admin - Delivery]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daily delivery jobs retrieved successfully
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/deliver_dailyjob",jwtmid,controller.dailyjob)

module.exports=router