const auth = (req , res , next) =>{
    let token = req.headers.authorization

    if(!token){
      return  res.status(401).json({message : "Something went wrong"})
    }
    next()
}

module.exports = auth 