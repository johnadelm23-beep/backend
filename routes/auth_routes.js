const express =  require("express")
const router = express.Router() ; 
 const {protected} = require("../middleware/authMiddleware")
 let {register, login} = require("../controllers/authControllers") ;

router.post("/register",register) ;
router.post("/login", login) ;

module.exports = router ;