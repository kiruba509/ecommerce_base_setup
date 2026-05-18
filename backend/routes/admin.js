const express = require("express");

const db = require("../config/db");

const router = express.Router();

// ==========================
// GET USERS COUNT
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
        success: true,
        total: rows[0].total
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({
        success: false,
        message: "Server Error"
      });

    }

  }
);

// ==========================
// GET ALL USERS
// ==========================
router.get(
  "/users",
  async (req, res) => {

    try {

      const [rows] =
        await db.query(
          "SELECT * FROM users"
        );

      res.json({
        success: true,
        users: rows
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({
        success: false,
        message: "Server Error"
      });

    }

  }
);

// ==========================
// DELETE USER
// ==========================
router.delete(
 '/users/:id',
  async (req, res) => {

    try {

      const { id } =
        req.params;

      const [result] =
        await db.query(
          "DELETE FROM users WHERE id=?",
          [id]
        );

      res.json({
        success: true,
        message: "Deleted Successfully"
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({
        success: false,
        message: "Server Error"
      });

    }

  }
);

module.exports = router;