const jwt = require("jsonwebtoken");

async function authUser(req,res,next){

    const token = req.cookies.token;
    
        if (!token) {
            
            return res.status(401).json({
                message: "Unauthorized"
            });
        }
    
        try {
    
            const decoded = jwt.verify(token, process.env.JWT_SECRETE);
    
            if (decoded.role !== "user" && decoded.role !== "artist") {
                return res.status(403).json({
                    message: "You don't have access to create music"
                });
            }

            req.user = decoded
            next()
        }

        catch (err) {

        return res.status(401).json({
            message: "Unauthorized"
        });
    }
}

module.exports = {authUser}