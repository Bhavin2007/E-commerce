import Header from "#components/header.jsx"
import axios from 'axios'
import { useEffect, useState} from "react"
import LoginButton from "#components/loginButton.jsx"
import {Link,useNavigate} from 'react-router'
import addTocart from "#controllers/addToCart.js"


export function HomePage({userDetails,setUserDetails,cart,setCart}){
  const navigate=useNavigate();

    // const displayAllItems=async ()=>{
    //     const products=await axios.get("http://localhost:5000/items");  
  const [products,updateProducts]=useState([]);
  // const [user,updateUser]=useState(null);
  useEffect(()=>{
    const getItems=async ()=>{
        const items= await axios.get(("http://localhost:5000/items"))
        updateProducts(items.data)
        // console.log(items)
    }
    getItems()}, [])

  // useEffect(()=>{
  //     const verify=async()=>{
  //       try{
  //         const auth=await axios.get("http://localhost:5000/auth",
  //            {withCredentials:true} 
  //         )
  //         updateUser(auth.data.user)
  //       }catch(err){
  //         updateUser(null) 
  //       }
  //     }
  //     verify()
  // },[location.key])
  
    return(
      <>
      <div className="mt-5 flex "  >
        <img src="blinkit.png" alt="" className="w-65 h-17 mx-4  "/>
      <Header/>
        <LoginButton userDetails={userDetails}/>
        <button className="border-2 border-slate-800 font-semibold ml-3 mr-6 py-3 px-7 rounded-md "> 
          <Link to="/checkout">
            Cart
          </Link>
        </button>
    </div>
    <div className="grid grid-cols-5 justify-items-center align my-15 mx-10 ">
      {
      //this brings products to our homepage
      products.map((item)=>{
          return (
          <div key={item._id} className=" flex flex-col items-center justify-items-center h-80 w-60 border-3 border-zinc-400 rounded-md mb-10  ">
          <div className="mt-2 ">
            <img src={item.img}  className="w-45 h-45"/>
          </div>
          <div className="text-sm font-semibold h-10 px-2 my-2">{item.name}</div>
          <div className="flex justify-items-center items-center mb-3 " >
              <div className="mr-6 font-semibold">${item.price}</div>
              <button className="border-2 text-lime-500 font-semibold border-lime-500 rounded-md p-3 " onClick={()=>{
                     if (!userDetails) {
                        navigate('/login');
                        return;
                    }
                  addTocart(userDetails._id,item._id,setCart)}
                }>
                Add to Cart 
              </button>
          </div>
          </div>
      )
    })
    }
    </div>
    </>
    )
}
export default HomePage