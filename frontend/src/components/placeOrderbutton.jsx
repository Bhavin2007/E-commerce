import { useState } from "react";
import handlePayment from "#controllers/paymentHandler.js";
export function PlaceOrderButton({ userDetails, setCart }) {

    const [loading, setLoading] = useState(false);
    
    if (!userDetails) {
        return (
            <button
                className="px-4 py-2 border-2 border-slate-800 rounded-md"
                onClick={() => window.location.href = "/login"}
            >
                Login
            </button>
        );
    }

    return (
        <button onClick={()=>{
            handlePayment(loading,setLoading,userDetails,setCart)
        }} disabled={loading}
            className="px-4 py-2 border-2 border-slate-800 rounded-md disabled:opacity-50"
        >
            {loading ? "Processing..." : "Place Order"}
        </button>
    );
}

export default PlaceOrderButton;