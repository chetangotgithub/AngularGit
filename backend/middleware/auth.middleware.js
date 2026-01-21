const { json } = require("express");
const jsonwebtoken = require("jsonwebtoken")

const authMiddleware = (req,res,next) => {
    try {
    const header = req.headers.authorization;

    if(!header || !header.startsWith('Bearer ')){
        return res.status(401).json({"status": "Failure", "message": "Access Token Missing"})
    }

    const token = header.split(" ")[1];
    const decode = jsonwebtoken.verify(token,process.env.SECRET_JWT_KEY)

    req.user = decode

    next()
    }catch(error){
        console.log(error)
        return res.status(401).json({"status": "Failure", "message": "Error occured"})
    }
}

module.exports = authMiddleware