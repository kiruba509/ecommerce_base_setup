const express = require("express");

const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());

app.use(express.json());

// ROUTES
const authRoutes =
  require("./routes/auth");

const adminRoutes =
  require("./routes/admin");

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/admin",
  adminRoutes
);

app.get("/", (req, res) => {

  res.json({
    message: "API Running"
  });

});

app.listen(5000, () => {

  console.log(
    "Server started on 5000"
  );

});