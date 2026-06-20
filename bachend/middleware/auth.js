import jwt from 'jsonwebtoken'


const authMiddleware = async(req,res,next) =>{
  const {token} = req.header;
  if(!token){
    return res.json({success:false,messege:"not authorise login again"})
  }
  try {
    const token_decode = jwt.verify(token,process.env.JWT_SECRET)
    req.body.userid = token_decode.id;
    next();
  } catch (error) {
    console.log(error);
    res.json({success:false,messege:"error"})
    
    
  }
}

export default authMiddleware