import jwt from 'jsonwebtoken'
import { User } from '../server.js';
export async function authentication(req,res,next){

    const token=req.cookies.accessToken
    console.log(token);
    if(token==null) return res.status(401).send('Please login first') //tells that the user that request not completed because of lack of authentication
    else{
        try{
            const decodedUser=jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
            const user=await User.findOne({_id:decodedUser.userid});
            console.log(user)
            if(!user){
                return res.status(404).send('user does not exist anymore')
            }
            req.user=user;
            next();
        }catch(err){
           return res.status(403).send()
        }
    }
}
export default authentication