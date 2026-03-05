const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const session = require("express-session");
const generateSwaggerDoc = require("./swagger");
const swaggerUI = require("swagger-ui-express");

const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/order");

const app = express();
const port = process.env.PORT || 3000;
const path = require("path");

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(bodyParser.json());

app.use(session({
  secret: 'mySecret',
  resave: false,
  saveUninitialized: false,
}));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// Swagger docs
generateSwaggerDoc().then(() => {
  const swaggerDocument = require("./swagger-output.json");
  app.use("/docs", swaggerUI.serve, swaggerUI.setup(swaggerDocument));

  app.listen(port, "0.0.0.0", (err) => {
    if (err) throw err;
    console.log(`Server running at port ${port}`);
  });
}).catch(err => {
  console.error("Failed to generate Swagger documentation", err);
  process.exit(1);
});