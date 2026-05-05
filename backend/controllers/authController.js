const db = require("../config/db");
const jwt = require("jsonwebtoken");

exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ msg: "Email and password are required" });
  }

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, result) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ msg: "Database error" });
      }

      if (result.length === 0) {
        return res.status(400).json({ msg: "User not found" });
      }

      const user = result[0];

      // Plain text password comparison (for development)
      if (password !== user.password) {
        return res.status(400).json({ msg: "Wrong password" });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, name: user.name },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name || 'User'
        }
      });
    }
  );
};