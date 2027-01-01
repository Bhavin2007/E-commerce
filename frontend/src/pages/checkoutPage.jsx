// import axios from 'axios';
import api from '../../axios';
import { useState,useEffect } from 'react';
import { PlaceOrderButton } from '#components/placeOrderbutton.jsx';
import AddToCart from '#components/addTocart.jsx';

//have to use this when images in the assets folder and have to load them in the deployed frontend
const images = import.meta.glob(
    "/src/assets/*",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

export  function CheckoutPage({userDetails,cart,setCart}){
    const [CartItemDetails,setCartItemDetails]=useState([]);
    useEffect(()=>{
        const updateCartDetail=async ()=>{

            const details=await Promise.all(
                cart.map(async (item)=>{
                    const id=item.itemid;
                    const res=await api.get(`/item/${id}`)
                        return{
                            ...res.data,
                            quantity:item.quantity
                        }
                })
            )
            const activeItemDetails=details.filter((item)=>{
                return item.archive===false
            })
            setCartItemDetails(activeItemDetails); 
        }
        updateCartDetail();
    },[cart]);
    let total=0;
    CartItemDetails.forEach((item)=>{
        total+=(item.price*item.quantity)
    })
    const deliveryFee=total>30? 30:0;
    return(
        <>
        <div className="grid grid-cols-2 items-center justify-items-center gap-4 bg-slate-300">
        <div>
        <div className='text-center text-4xl my-7 text-slate-800'>Items</div>
        <div className='h-[72vh] overflow-y-auto scrollbar-hide'>
        {
        CartItemDetails.map((item)=>{
            return(
                <div  key={item._id} className="flex items-center border-2 border-slate-800 rounded-md my-5 mx-5 ">
                    <img src={images[item.img]} className="w-45 h-45 mx-4 "/>
                    <div className='mx-3 '>
                        <div className="font-semibold mr-3 mb-2">Item:{item.name}</div>
                        <div className="font-semibold mb-2 ">Price:₹{item.price}</div>
                        <div className='w-20 ' >
                        <AddToCart item={item} userDetails={userDetails} cart={cart} setCart={setCart}/>
                        </div>
                    </div>
                </div> 
            )
        })
        }
        </div>
        </div>
        <div className="border-2 border-slate-800 w-full max-w-sm h-80 rounded-md" >
            <div className='text-4xl font-semibold text-center mt-4 mb-6 '>Total Bill</div>
            <div className='text-center text-2xl'>Total Amount:₹{total.toFixed(2)}</div>
            <div className='text-center text-2xl'>Delivery Fee:₹{deliveryFee}</div>
            <div className='text-center text-2xl'>Grand Total:₹{(total+deliveryFee).toFixed(2)}</div>
            <div className='text-center text-3xl mt-5 '>
            <PlaceOrderButton userDetails={userDetails} setCart={setCart}/> 
            </div>
        </div>
        </div>
        </>
    )
}
export default CheckoutPage