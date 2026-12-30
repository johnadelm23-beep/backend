  let jwt = require("jsonwebtoken")

  let protected = async function(req, res, next){
    try{
        const authHeader = req.headers.authorization ; 
    if(!authHeader || !authHeader.startWith('Bearer'))
    {
        return res.status(401).json({message:"No token provided"}) ;
    }
    const token = authHeader.split(' ')[1];
    const decoded = await jwt.verify(token, process.env.JWT_TOKEN);
    req.user = decoded ; 
    next();
    }catch(e){
        res.status(500).json({message:e.message});
    }
}


module.exports = {protected}; 