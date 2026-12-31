// import axios from 'axios'
import api from '../../axios';
export async function loginUser(phoneNo,password,userDetails,setUserDetails,setCart){
    try{    
        const res=await api.post("/login",{
            phoneNo:phoneNo,
            password:password
        },{
            withCredentials:true
        })
        // console.log(res.data.user)
        setUserDetails(res.data.user);
        const res2=await api.get(`/getcart/${res.data.user._id}`)
        // console.log(res2.data.cartitems)
        setCart(res2.data.cartitems)
        return true;
    }catch(error){
        console.log(error);
        return false;
    }
    
}
export default loginUser