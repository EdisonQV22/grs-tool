const jwt = require("jsonwebtoken");

const authRequired = (req, res, next) => {
  //const { token } = req.cookies || req.headers["authorization"];
  //    const token = req.cookies.token || req.headers['authorization'];
  //let token = req.headers.authorization.split(' ');
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.startsWith("Bearer ") 
    ? authHeader.split(" ")[1] 
    : null;
    
  if (!token) {
    console.log("token no encontrado");
    return res.status(401).json({ msg: "No autorizado" });
  }
  jwt.verify(token, process.env.TOKEN_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ msg: "Token no válido" });
    }
    req.user = user;
    next();
  });
  console.log(token);
};

module.exports = { authRequired };
