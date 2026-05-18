const jwt = require("jsonwebtoken");

const auth = (roles = []) => {

  return (req, res, next) => {

    const token =
      req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "No Token"
      });
    }

    try {

      const decoded =
        jwt.verify(
          token,
          process.env.JWT_SECRET
        );

      req.user = decoded;

      if (
        roles.length &&
        !roles.includes(decoded.role)
      ) {

        return res.status(403).json({
          message: "Access Denied"
        });

      }

      next();

    } catch {

      return res.status(401).json({
        message: "Invalid Token"
      });

    }

  };

};

module.exports = auth;