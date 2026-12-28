import axios from 'axios'
export const addTocart=async (userid,itemid,setCart)=>{
    const res=await axios.post("http://localhost:5000/addToCart",{
        userid:userid,
        itemid:itemid
    })
    setCart(res.data);
}

export const removeFromCart=async(userid,itemid,setCart)=>{
    const res=await axios.post("http://localhost:5000/remove",{
        userid:userid,
        itemid:itemid
    })
    setCart(res.data);
}


