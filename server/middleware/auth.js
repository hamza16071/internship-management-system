import jwt from "jsonwebtoken";

export default function auth(requiredRole) {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization || req.headers["x-auth-token"];
      if (!authHeader) return res.status(401).json({ msg: "No token, authorization denied" });

      const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded.user;

      if (requiredRole && req.user.role !== requiredRole) {
        return res.status(403).json({ msg: "Forbidden: insufficient role" });
      }
      next();
    } catch (err) {
      return res.status(401).json({ msg: "Token is not valid" });
    }
  };
}
