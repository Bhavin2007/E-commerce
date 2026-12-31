// import axios from "axios"
import api from "../../axios";
export const registerUser=async(event)=>{
    event.preventDefault();
    const formData=new FormData(event.target);
    const payload=Object.fromEntries(formData.entries()); //get the data from this Form
    // console.log(payload);
    try{
        await api.post("/register",payload)
        return true;
    }catch{
        return false
    }
}