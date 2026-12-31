import Header from "#components/header.jsx"
// import axios from 'axios'
import api from "../../axios"
import { useEffect, useState} from "react"
import LoginButton from "#components/loginButton.jsx"
import {Link} from 'react-router'
import AdminPage from "./adminPage"
import UserPage from "./userPage"

export function HomePage({userDetails,cart,setCart}){

    // const displayAllItems=async ()=>{
    //     const products=await axios.get("http://localhost:5000/items");  
  const [products,updateProducts]=useState([]);
  // const [user,updateUser]=useState(null);
  useEffect(()=>{
    const getItems=async ()=>{
        const items= await api.get(("/items"))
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
       {
        //conditional rendering of the cart button when the user is the admin
       ( userDetails && userDetails.role!="admin") && <button className="border-2 border-slate-800 font-semibold ml-3 mr-6 py-3 px-7 rounded-md "> 
          <Link to="/checkout">
            Cart
          </Link>
        </button>
      }
    </div>
    {
    //logic to load admin page if the user is the admin else load the item page
    (userDetails && userDetails.role) ==="admin"? <AdminPage/>:<UserPage products={products} userDetails={userDetails} cart={cart} setCart={setCart}/>
    }
    </>
    )
}
export default HomePage