// import axios from 'axios'
import api from '../../axios';
export const addTocart=async (userid,itemid,setCart)=>{
    try{
        const res=await api.post("/addToCart",{
            userid:userid,
            itemid:itemid
        })
        setCart(res.data);
    }catch{
        alert("No more in Stock!!")
    }
}

export const removeFromCart=async(userid,itemid,setCart)=>{
    const res=await api.post("/remove",{
        userid:userid,
        itemid:itemid
    })
    setCart(res.data);
}


 