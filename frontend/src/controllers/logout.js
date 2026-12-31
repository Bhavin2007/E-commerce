// import axios from 'axios'
import api from '../../axios'
export const logout=async(setUserDetails,setCart)=>{
    try{
        await api.post("/logout",{},{
            withCredentials:true
        })
        setUserDetails(null)
        setCart([])
    }catch(error){
        console.log(error)
    }
    
}
export default logout