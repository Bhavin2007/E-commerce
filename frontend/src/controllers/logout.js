import axios from 'axios'
export const logout=async(setUserDetails,setCart)=>{
    try{
        const res=await axios.post("http://localhost:5000/logout",{},{
            withCredentials:true
        })
        setUserDetails(null)
        setCart([])
    }catch(error){
        console.log(error)
    }
    
}
export default logout