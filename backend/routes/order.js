const express = require("express");
const router = express.Router();
const { createOrder, getAllOrders, getOrderById, deleteOrder, updateOrderStatus } = require("../controllers/orderController");

router.post("/createOrder", createOrder);
router.get("/getAllOrders", getAllOrders);
router.get("/getOrderById/:id", getOrderById);
router.delete("/deleteOrder/:id", deleteOrder);
router.put("/updateOrderStatus/:id", updateOrderStatus);

module.exports = router;
