import jwt from 'jsonwebtoken'
export function authentication(req,res,next){
    const authHeader=req.headers['authorization']  // request headers have several parameters and one such parameter is authorization
    const token= authHeader && authHeader.split(' ')[1] // if authHeader is null then token is null else we extract the token format:BEARER token
    if(token==null) return res.status(401) //tells that the user that request not completed because of lack of authentication

    jwt.verify(token,process.env.ACCESS_TOKEN_SECRET,(err,user)=>{
        if(err) return res.status(403).send('Token cannot be validated')
        req.user=user
        next();
    })
}
export default authentication