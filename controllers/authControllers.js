let userModel =require("../models/userModel") ;
 let bcryptjs = require("bcryptjs")
  let jwt = require("jsonwebtoken")
let login = async function (req, res) {
       try{
        const {email, password} = req.body ;
        let user = await userModel.findOne({email}) ;
        if(!user){
            return res.status(400).json({message:"Invalid email or password"}) ;
        }
    const isMatch = await bcryptjs.compare(password,user.password);
    if(!isMatch){
    return    res.status(400).json({message:"Invalid email or password"}) ;
    } 
  
     let token = await jwt.sign(
        {id:user._id} ,
        process.env.JWT_TOKEN ,
          {expiresIn:'7d'}
     ) ;
     res.status(200).json({message:"Success", 
 
         token , 
         data:{
            id:user._id ,
            name:user.name , 
            email:user.email
         }

     })
     

       }catch(e){
        res.status(500).json({message:e.message});
       }
}

let register = async  function(req, res){
  try{
     const {name, email, password} = req.body ;
   let existingUser = await userModel.findOne({email}) ;
   if(existingUser){
    return res.status(400).json({message:"Failed", data:"This email is already used"}) ;
   }
   const hashedPass = await bcryptjs.hash(password,10) ;
    let newUser = await userModel.create({
        name,email,password:hashedPass
    }) ;
    

    res.status(201).json({message:"Success", data:{
        id:newUser._id,
        name:newUser.name,
        email:newUser.email
    }}) ;
  }catch(e){
     res.status(500).json({message:e.message});
  }
}


module.exports = {register, login}