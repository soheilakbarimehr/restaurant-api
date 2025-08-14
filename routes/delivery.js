const express=require("express")
const controller=require("../controllers/dliverypanel")
const {body}=require("express-validator")
const jwtmid=require("../middleware/jwtverify")
const upload=require("../middleware/upload")
const router=express.Router()

/**
 * @swagger
 * /delivery/submit_factor:
 *   post:
 *     summary: Submit delivery factor
 *     description: Submit a delivery factor for processing
 *     tags: [Delivery]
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
 *                 description: Order ID to submit for delivery
 *     responses:
 *       200:
 *         description: Delivery factor submitted successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       404:
 *         description: Order not found
 */
router.post("/submit_factor",jwtmid,controller.submitactor)

/**
 * @swagger
 * /delivery/finish_order:
 *   post:
 *     summary: Finish delivery order
 *     description: Mark a delivery order as completed
 *     tags: [Delivery]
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
 *                 description: Order ID to mark as finished
 *     responses:
 *       200:
 *         description: Order marked as finished successfully
 *       401:
 *         description: Unauthorized - JWT token required
 *       404:
 *         description: Order not found
 */
router.post("/finish_order",jwtmid,controller.finishorder)

/**
 * @swagger
 * /delivery/show_order:
 *   get:
 *     summary: Get delivery orders
 *     description: Retrieve all orders assigned to the delivery person
 *     tags: [Delivery]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Delivery orders retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   customer:
 *                     type: object
 *                     properties:
 *                       user_firstname:
 *                         type: string
 *                       user_lastname:
 *                         type: string
 *                       phone:
 *                         type: string
 *                   items:
 *                     type: array
 *                     items:
 *                       type: object
 *                   total_amount:
 *                     type: number
 *                   status:
 *                     type: string
 *                   delivery_address:
 *                     type: object
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/show_order",jwtmid,controller.showdeliveryfactor)

/**
 * @swagger
 * /delivery/show_info:
 *   get:
 *     summary: Get delivery information
 *     description: Retrieve delivery person's profile and work information
 *     tags: [Delivery]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Delivery information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 delivery_person:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                     phone:
 *                       type: string
 *                     status:
 *                       type: string
 *                 today_orders:
 *                   type: number
 *                 total_earnings:
 *                   type: number
 *                 current_location:
 *                   type: object
 *       401:
 *         description: Unauthorized - JWT token required
 */
router.get("/show_info",jwtmid,controller.process)

module.exports=router
