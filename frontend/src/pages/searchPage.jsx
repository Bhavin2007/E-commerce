import Header from "#components/header.jsx"
import axios from 'axios'
import { useEffect, useState } from "react"
import {Link} from 'react-router'

export function SearchPage(){
    // const displayAllItems=async ()=>{
    //     const products=await axios.get("http://localhost:5000/items");
    return(
      <>
      <div className="mt-5 flex "  >
        <img src="blinkit.png" alt="" className="w-65 h-17 mx-4  "/>
      <Header/>
        <button className="border-2 border-slate-800 font-semibold ml-3 mr-6 py-3 px-7 rounded-md "> 
          <Link to="/checkout">
            Cart
          </Link>
        </button>
    </div>
    <div className="grid grid-cols-5 justify-items-center align my-15 mx-10 ">
    </div>
    </>
    )
}
export default SearchPage