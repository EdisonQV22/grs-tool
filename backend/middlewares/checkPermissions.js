const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
//Verificar permisos de usuario
const checkPermissions = (requiredPermissions) => {
  return async (req, res, next) => {
    try {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
      const user = await User.findById(decoded.userId).populate("userRole");
      if (!user || !user.userRole) {
        return res.status(403).json({ message: "Acceso no permitido" });
      }
      const userPermissions = user.userRole.permissions;
      const hashPermissions = requiredPermissions.every((permission) =>
        userPermissions.includes(permission)
      );

      if (!hashPermissions) {
        return res.status(403).json({ message: "Acceso no permitido" });
      }

      next();
    } catch (error) {
      res.status(500).json({
        message: "Error al verificar permisos",
      });
    }
  };
};

module.exports = checkPermissions;
