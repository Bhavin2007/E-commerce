import {addTocart,removeFromCart} from "#controllers/cartFunctions.js";
import { useNavigate } from "react-router";
export function AddToCart({item,userDetails,cart,setCart}){
    const navigate=useNavigate();
    let quantity=0
    if(cart){
        const foundItem=cart.find((product)=>{
            return product.itemid===item._id
        })
         quantity=foundItem?.quantity||0
    }
    
    return(
        <>
        {
            quantity===0?<button className="border-2 text-lime-500 font-semibold border-lime-500 rounded-md p-3 " onClick={()=>{
                if (!userDetails) {
                navigate('/login');
                return;
                }
                addTocart(userDetails._id,item._id,setCart)}
            }>
            Add to Cart 
            </button>:
            <div className="border-2 border-slate-800 rounded-sm flex justify-center items-center">
                <button className="text-2xl mx-2 pb-" onClick={()=>{
                    removeFromCart(userDetails._id,item._id,setCart)
                }}>
                    -
                </button>

                <span className="text-xl">{quantity}</span>
                
                <button className="text-2xl mx-2" onClick={()=>{
                    addTocart(userDetails._id,item._id,setCart)
                }}>
                    +
                </button>
                
            </div>
         }
        </>
    )
}
export default AddToCart