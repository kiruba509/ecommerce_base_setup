const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");


// ========================
// REGISTER
// ========================
router.post("/register", async (req, res) => {

  try {

    const { name, email, password } = req.body;

    // 1. check empty
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields required"
      });
    }

    // 2. check existing user
    const [existing] = await db.query(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    // 3. hash password
    const hashed = await bcrypt.hash(password, 10);

    // 4. FORCE role = CUSTOMER (IMPORTANT)
    await db.query(
      `INSERT INTO users (name,email,password,role)
       VALUES (?,?,?,?)`,
      [name, email, hashed, "CUSTOMER"]
    );

    res.json({
      message: "User created successfully"
    });

 } catch (err) {

  console.log("ERROR => ", err);

  res.status(500).json({
    message: err.message
  });

}

});


// ========================
// LOGIN
// ========================
router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email & Password required"
      });
    }

    const [users] = await db.query(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    const user = users[0];

    if (!user) {
      return res.status(400).json({
        message: "Invalid Email"
      });
    }

    const valid = await bcrypt.compare(
      password,
      user.password
    );

    if (!valid) {
      return res.status(400).json({
        message: "Wrong Password"
      });
    }

    // create token
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    res.json({
      token,
      user
    });

  } catch (err) {
    console.log("ERROR => ", err);
    res.status(500).json({
      message: "Server error"
    });
  }

});
// ==========================
// GET ALL USERS
// ==========================
router.get(
  "/users",
  async (req, res) => {

    try {

      const [users] =
        await db.query(
          "SELECT * FROM users ORDER BY id DESC"
        );

      res.json(users);

    } catch (err) {

      console.log(err);

      res.status(500).json({
        message: "Server Error"
      });

    }

  }
);



// ==========================
// USERS COUNT
// ==========================
router.get(
  "/users/count",
  async (req, res) => {

    try {

      const [rows] =
        await db.query(
          "SELECT COUNT(*) as total FROM users"
        );

      res.json({
        total: rows[0].total
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({
        message: "Server Error"
      });

    }

  }
);



// ==========================
// PRODUCTS COUNT
// ==========================
router.get(
  "/products/count",
  async (req, res) => {

    try {

      const [rows] =
        await db.query(
          "SELECT COUNT(*) as total FROM products"
        );

      res.json({
        total: rows[0].total
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({
        message: "Server Error"
      });

    }

  }
);



// ==========================
// UPDATE USER ROLE
// ==========================
router.put(
  "/users/:id/role",
  async (req, res) => {

    try {

      const { id } =
        req.params;

      const { role } =
        req.body;

      // VALIDATION
      if (
        !role
      ) {

        return res.status(400).json({
          message: "Role required"
        });

      }

      await db.query(
        "UPDATE users SET role=? WHERE id=?",
        [role, id]
      );

      res.json({
        message: "Role updated"
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({
        message: "Server Error"
      });

    }

  }
);



// ==========================
// DELETE USER
// ==========================
// router.delete(
//   "/users/:id",
//   async (req, res) => {

//     try {

//       const { id } =
//         req.params;

//       await db.query(
//         "DELETE FROM users WHERE id=?",
//         [id]
//       );

//       res.json({
//         message: "User deleted successfully"
//       });

//     } catch (err) {

//       console.log(err);

//       res.status(500).json({
//         message: "Server Error"
//       });

//     }

//   }
// );

module.exports = router;