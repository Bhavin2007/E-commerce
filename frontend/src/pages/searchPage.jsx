import Header from "#components/header.jsx"
import {  useState } from "react"
import {Link} from 'react-router'
import AddToCart from "#components/addTocart.jsx"
import {unarchiveItem,archiveItem,deleteItem } from "#controllers/adminFunctions.js"

const images = import.meta.glob(
    "/src/assets/*",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

export function SearchPage({userDetails,cart ,setCart}){
    // const displayAllItems=async ()=>{
    //     const products=await axios.get("http://localhost:5000/items");
    const [matchedItems,setMatchedItems]=useState([])
    return(
      <>
      <div className="mt-5 flex "  >
        <img src="blinkit.png" alt="" className="w-65 h-17 mx-4  "/>
      <Header  setMatchedItems={setMatchedItems}/>
      {
       ( userDetails && userDetails.role!="admin") && <button className="border-2 border-slate-800 font-semibold ml-3 mr-6 py-3 px-7 rounded-md "> 
          <Link to="/checkout">
            Cart
          </Link>
        </button>
      }
        
    </div>
        <div className="grid grid-cols-5 justify-items-center align my-15 mx-10 ">
          {
          
          matchedItems.map((item)=>{
              return (
              <div key={item._id} className=" flex flex-col items-center justify-items-center  w-60 border-3 border-zinc-400 rounded-md mb-10  ">
              <div className="mt-2 ">
                <img src={images[item.img]}  className="w-45 h-45"/>
              </div>
              
              {// conditionally rendering the card on the search page based on the user role
                (userDetails &&userDetails.role==="admin")?
                <>
                <div className="text-sm font-semibold h-10 px-2 my-2">{item.name}</div>
                <div className="flex justify-items-center items-center mb-3 " >
                    <div className="mr-6 font-semibold">Price:${item.price}</div>
                </div>
                <div className="flex justify-items-center items-center mb-3 " >
                    <div className="mr-6 font-semibold">Category:{item.category}</div>
                </div>
                <div className="flex justify-items-center items-center mb-3 " >
                    <div className="mr-6 font-semibold">Stock:{item.stock}</div>
                </div>
                <div className="flex justify-items-center items-center mb-3 mt-3 " >
                  <Link to={`/updateItem/${item._id}`}>
                  <button className="border-2 text-lime-500 font-semibold border-lime-500 rounded-md p-3 mx-4 " >
                    Update 
                  </button>
                  </Link>
                  {item.archive?
                    <button className="border-2 text-amber-500  font-semibold border-amber-500 rounded-md p-3 mx-4 " onClick={()=>{
                      unarchiveItem(item._id,setMatchedItems);
                    }} >
                    Unarchive
                  </button> :
                    //else render      
                    <button className="border-2 text-amber-500  font-semibold border-amber-500 rounded-md p-3 mx-4 " onClick={()=>{
                      archiveItem(item._id,setMatchedItems);
                    }} >
                    Archive
                  </button>}
              </div>
              <div className="flex justify-items-center items-center mb-3 " >
                  <button className="border-2 text-red-800 font-semibold border-red-800 rounded-md p-3 " onClick={()=>{
                      deleteItem(item._id,setMatchedItems);
                  }} > 
                    Delete
                  </button>
              </div>
                </>:
                <>
              <div className="text-sm font-semibold h-10 px-2 my-2">{item.name}</div>
              <div className="flex justify-items-center items-center mb-3 " >
                  <div className="mr-6 font-semibold">₹{item.price}</div>
                  <AddToCart item={item} userDetails={userDetails} cart={cart} setCart={setCart}/>
              </div>
              </>
              }
              </div>
          )
        })
        }
        </div>
    </>
    )
}
export default SearchPage