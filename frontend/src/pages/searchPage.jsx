import Header from "#components/header.jsx"
import {  useState } from "react"
import {Link} from 'react-router'
import AddToCart from "#components/addTocart.jsx"

export function SearchPage({userDetails,cart ,setCart}){
    // const displayAllItems=async ()=>{
    //     const products=await axios.get("http://localhost:5000/items");
    const [matchedItems,setMatchedItems]=useState([])
    return(
      <>
      <div className="mt-5 flex "  >
        <img src="blinkit.png" alt="" className="w-65 h-17 mx-4  "/>
      <Header  setMatchedItems={setMatchedItems}/>
        <button className="border-2 border-slate-800 font-semibold ml-3 mr-6 py-3 px-7 rounded-md "> 
          <Link to="/checkout">
            Cart
          </Link>
        </button>
    </div>
        <div className="grid grid-cols-5 justify-items-center align my-15 mx-10 ">
          {
          //this brings products to our homepage
          matchedItems.map((item)=>{
              return (
              <div key={item._id} className=" flex flex-col items-center justify-items-center h-80 w-60 border-3 border-zinc-400 rounded-md mb-10  ">
              <div className="mt-2 ">
                <img src={item.img}  className="w-45 h-45"/>
              </div>
              <div className="text-sm font-semibold h-10 px-2 my-2">{item.name}</div>
              <div className="flex justify-items-center items-center mb-3 " >
                  <div className="mr-6 font-semibold">${item.price}</div>
                  <AddToCart item={item} userDetails={userDetails} cart={cart} setCart={setCart}/>
              </div>
              </div>
          )
        })
        }
        </div>
    </>
    )
}
export default SearchPage