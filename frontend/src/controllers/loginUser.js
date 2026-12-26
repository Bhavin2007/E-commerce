import axios from 'axios'
export async function loginUser(phoneNo,password,userDetails,setUserDetails){
    try{    
        const res=await axios.post("http://localhost:5000/login",{
            phoneNo:phoneNo,
            password:password
        })
        setUserDetails(res.data.user);
        return true;
    }catch(error){
        console.log(error);
        return false;
    }
    
}
export default loginUser