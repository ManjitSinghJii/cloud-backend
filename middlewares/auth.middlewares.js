// import jwt from "jsonwebtoken"
// import UserModel from "../models/user.model.js";

// const protect = async (req, res, next)=> { 
//     let token;
//     if ( req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        
//         try{
//             token = req.headers.authorization.split(" ")[1];

//             const decoded = jwt.verify(token, process.env.JWT_SECRET)
                        
//             req.user = await UserModel.findById(decoded.id).select("-password");
//             next();
//         }
//         catch (error) {
//             return res.status(401).json({ message: "Not authorized, token failed " +error.message });
//         }
//     }

//     if (!token) {
//         return res.status(401).json({ message: "Not authorized, no token" });
//     }
// }

// export default protect

import jwt from "jsonwebtoken";

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export default protect