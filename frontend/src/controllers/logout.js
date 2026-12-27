import axios from 'axios'
export const logout=async(setUserDetails)=>{
    try{
        const res=await axios.post("http://localhost:5000/logout",{},{
            withCredentials:true
        })
        setUserDetails(null)
    }catch(error){
        console.log(error)
    }
    
}
export default logout