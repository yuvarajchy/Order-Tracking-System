// orderController.js
const db = require("../db");
const { v4: uuidv4 } = require("uuid");

// Create a new order
exports.createOrder = async (req, res) => {
  const { user_id, customer_name, customer_email, customer_phone, customer_address, customer_city, customer_district, shipping_method, shipping_carrier, estimated_delivery, items } = req.body;

  if (!customer_name || !customer_email || !items || !items.length) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const orderNumber = `ORD-${uuidv4().split("-")[0].toUpperCase()}`;
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  try {
    // 1️⃣ Insert order
    const [orderResult] = await db.query(
      `INSERT INTO tbl_orders 
        (order_number, user_id, customer_name, customer_email,
        customer_phone, customer_address, customer_city,
        customer_district,
        shipping_method,
        shipping_carrier,
        estimated_delivery,
        total_amount,
        status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderNumber,
        user_id || null,
        customer_name,
        customer_email,
        customer_phone || null,
        customer_address || null,
        customer_city || null,
        customer_district || null,
        shipping_method || null,
        shipping_carrier || null,
        estimated_delivery || null,
        totalAmount,
        "pending"
      ]
    );

    const orderId = orderResult.insertId;

    // 2️⃣ Insert order items
    for (const item of items) {
      await db.query(
        "INSERT INTO tbl_order_items (order_id, product_name, sku, quantity, price) VALUES (?, ?, ?, ?,?)",
        [orderId, item.product_name, item.sku || null, item.quantity, item.price]
      );
    }

    // 3️⃣ Insert initial tracking

    const locationParts = [];

    if (customer_address) locationParts.push(customer_address);
    if (customer_city) locationParts.push(customer_city);
    if (customer_district) locationParts.push(customer_district);

    const location = locationParts.length > 0
      ? locationParts.join(", ")
      : "Unknown Location"; // fallback

    await db.query(
      `INSERT INTO tbl_order_tracking 
   (order_id, status, description, location, updated_by) 
   VALUES (?, ?, ?, ?, ?)`,
      [
        orderId,
        "pending",
        "Order created",
        location,
        user_id || null
      ]
    );

    res.status(201).json({
      status: 201,
      message: "Order created successfully",
      order_id: orderId,
      order_number: orderNumber,
    });
  } catch (err) {
    console.error("Create order error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get all orders
// exports.getAllOrders = async (req, res) => {
//   try {
//     // 1️⃣ Get all orders
//     const [orders] = await db.query(`
//       SELECT 
//         id,
//         order_number,
//         user_id,
//         customer_name,
//         customer_email,
//         total_amount,
//         status,
//         created_at,
//         updated_at
//       FROM tbl_orders
//       ORDER BY created_at DESC
//     `);

//     // 2️⃣ Get items and tracking for each order
//     const ordersWithDetails = await Promise.all(
//       orders.map(async (order) => {
//         const [items] = await db.query(
//           `SELECT 
//             id,
//             order_id,
//             product_name,
//             quantity,
//             price
//            FROM tbl_order_items
//            WHERE order_id = ?`,
//           [order.id]
//         );

//         const [tracking] = await db.query(
//           `SELECT 
//             id,
//             order_id,
//             status,
//             description,
//             location,
//             updated_by,
//             created_at
//            FROM tbl_order_tracking
//            WHERE order_id = ?
//            ORDER BY created_at ASC`,
//           [order.id]
//         );

//         return {
//           ...order,
//           items: items || [],
//           tracking: tracking || []
//         };
//       })
//     );

//     // 3️⃣ Calculate total orders of last month
//     const [totalLastMonthResult] = await db.query(`
//       SELECT COUNT(*) AS total_last_month
//       FROM tbl_orders
//       WHERE YEAR(created_at) = YEAR(CURDATE() - INTERVAL 1 MONTH)
//         AND MONTH(created_at) = MONTH(CURDATE() - INTERVAL 1 MONTH)
//     `);
//     const totalLastMonth = totalLastMonthResult[0].total_last_month || 0;

//     // 4️⃣ Send response
//     res.status(200).json({
//       status: 200,
//       totalLastMonth,          // ✅ total orders from last month
//       orders: ordersWithDetails
//     });

//   } catch (err) {
//     console.error("Get all orders error:", err);

//     res.status(500).json({
//       status: 500,
//       totalLastMonth: 0,
//       orders: []
//     });
//   }
// };


exports.getAllOrders = async (req, res) => {
  try {
    // 1️⃣ Get all orders
    const [orders] = await db.query(`
      SELECT 
        id,
        order_number,
        user_id,
        customer_name,
        customer_email,
        total_amount,
        status,
        created_at,
        updated_at
      FROM tbl_orders
      ORDER BY created_at DESC
    `);

    // 2️⃣ Get items and tracking for each order
    const ordersWithDetails = await Promise.all(
      orders.map(async (order) => {
        const [items] = await db.query(
          `SELECT 
            id,
            order_id,
            product_name,
            sku,
            quantity,
            price
           FROM tbl_order_items
           WHERE order_id = ?`,
          [order.id]
        );

        const [tracking] = await db.query(
          `SELECT 
            id,
            order_id,
            status,
            description,
            location,
            updated_by,
            created_at
           FROM tbl_order_tracking
           WHERE order_id = ?
           ORDER BY created_at ASC`,
          [order.id]
        );

        return {
          ...order,
          items: items || [],
          tracking: tracking || []
        };
      })
    );

    // 3️⃣ Calculate stats
    const [statsResult] = await db.query(`
      SELECT 
        -- Total orders and revenue for last month
        (SELECT COUNT(*) 
         FROM tbl_orders 
         WHERE YEAR(created_at) = YEAR(CURDATE() - INTERVAL 1 MONTH)
           AND MONTH(created_at) = MONTH(CURDATE() - INTERVAL 1 MONTH)
        ) AS total_last_month,
        (SELECT SUM(total_amount) 
         FROM tbl_orders 
         WHERE YEAR(created_at) = YEAR(CURDATE() - INTERVAL 1 MONTH)
           AND MONTH(created_at) = MONTH(CURDATE() - INTERVAL 1 MONTH)
        ) AS total_revenue_last_month,
        -- Pending orders till now
        (SELECT COUNT(*) FROM tbl_orders WHERE status = 'pending') AS pending_status,
        -- Delivered orders till now
        (SELECT COUNT(*) FROM tbl_orders WHERE status = 'delivered') AS delivered_status
    `);

    const stats = statsResult[0] || {
      total_last_month: 0,
      total_revenue_last_month: 0,
      pending_status: 0,
      delivered_status: 0
    };

    // 4️⃣ Send response
    res.status(200).json({
      status: 200,
      stats,
      orders: ordersWithDetails
    });

  } catch (err) {
    console.error("Get all orders error:", err);

    res.status(500).json({
      status: 500,
      stats: {
        total_last_month: 0,
        total_revenue_last_month: 0,
        pending_status: 0,
        delivered_status: 0
      },
      orders: []
    });
  }
};

// Get a single order by ID
exports.getOrderById = async (req, res) => {
  const { id } = req.params;
  try {
    const [orders] = await db.query("SELECT * FROM tbl_orders WHERE id = ?", [id]);
    if (orders.length === 0) return res.status(404).json({ error: "Order not found" });

    const order = orders[0];

    const [items] = await db.query("SELECT * FROM tbl_order_items WHERE order_id = ?", [id]);
    const [tracking] = await db.query(
      "SELECT * FROM tbl_order_tracking WHERE order_id = ? ORDER BY created_at ASC",
      [id]
    );

    res.status(200).json({ status: 200, order, items, tracking });
  } catch (err) {
    console.error("Get order by ID error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update order status
// exports.updateOrderStatus = async (req, res) => {
//   const { id } = req.params;
//   const { status, description, updated_by } = req.body;

//   if (!status) return res.status(400).json({ error: "Status is required" });

//   try {
//     await db.query("UPDATE tbl_orders SET status = ?, updated_at = NOW() WHERE id = ?", [status, id]);

//     await db.query(
//       "INSERT INTO tbl_order_tracking (order_id, status, description, location, updated_by) VALUES (?, ?, ?, ?, ?)",
//       [id, status, description || `Status updated to ${status}`, updated_by || null]
//     );

//     res.status(200).json({ status: 200, message: "Order status updated successfully" });
//   } catch (err) {
//     console.error("Update order status error:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

exports.updateOrderStatus = async (req, res) => {
  const { id } = req.params; // order ID
  const { status, description, updated_by } = req.body; // <-- get from frontend
  const userId = updated_by || null; // fallback to null if not provided

  if (!status) return res.status(400).json({ error: "Status is required" });

  try {
    // Update main order
    await db.query(
      "UPDATE tbl_orders SET status = ?, updated_at = NOW() WHERE id = ?",
      [status, id]
    );

    // Get order address for location
    const [order] = await db.query(
      "SELECT customer_address, customer_city, customer_district FROM tbl_orders WHERE id = ?",
      [id]
    );

    const locationParts = [];
    if (order[0].customer_address) locationParts.push(order[0].customer_address);
    if (order[0].customer_city) locationParts.push(order[0].customer_city);
    if (order[0].customer_district) locationParts.push(order[0].customer_district);
    const location = locationParts.length > 0 ? locationParts.join(", ") : "Unknown";

    // Insert tracking row
    await db.query(
      `INSERT INTO tbl_order_tracking (order_id, status, description, location, updated_by)
       VALUES (?, ?, ?, ?, ?)`,
      [
        id,
        status,
        description || `Order moved to ${status}`,
        location,
        userId
      ]
    );

    res.status(200).json({ status: 200, message: "Order status updated successfully" });
  } catch (err) {
    console.error("Update order status error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Delete an order
exports.deleteOrder = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM tbl_orders WHERE id = ?", [id]);
    await db.query("DELETE FROM tbl_order_items WHERE order_id = ?", [id]);
    await db.query("DELETE FROM tbl_order_tracking WHERE order_id = ?", [id]);
    res.status(200).json({ status: 200, message: "Order deleted successfully" });
  } catch (err) {
    console.error("Delete order error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};



// Get all orders with items count and creator
// exports.getAllOrders = async (req, res) => {
//   try {
//     const [orders] = await db.query(`
//       SELECT
//         o.id,
//         o.order_number,
//         o.customer_name,
//         o.customer_email,
//         o.customer_phone,
//         o.customer_city,
//         o.customer_district,
//         o.total_amount,
//         o.status,
//         o.created_at,
//         o.updated_at,
//         u.username AS created_by,

//         COUNT(oi.id) AS total_items

//       FROM tbl_orders o

//       LEFT JOIN tbl_users u ON o.user_id = u.id
//       LEFT JOIN tbl_order_items oi ON o.id = oi.order_id

//       GROUP BY o.id

//       ORDER BY o.created_at DESC
//     `);

//     res.status(200).json({
//       status: 200,
//       total: orders.length,
//       orders: orders
//     });

//   } catch (err) {
//     console.error("Get all orders error:", err);
//     res.status(500).json({
//       status: 500,
//       error: "Internal server error"
//     });
//   }
// };