import { Link } from "react-router"
export function PlaceOrderButton({userDetails}){
    if(userDetails){
        return(
            <Link to="/placeOrder">
            <button className="px-4 py-2 border-2 border-slate-800 rounded-md">Place Order</button>
            </Link>
        )
    }
    else{
        return(
             <Link to="/login">
            <button className="px-4 py-2 border-2 border-slate-800 rounded-md">Login</button>
            </Link>
        )
    }
}