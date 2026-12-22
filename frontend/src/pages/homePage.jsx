import Header from "#components/header.jsx"
import axios from 'axios'
import { useEffect, useState } from "react"
export function HomePage(){
    // const displayAllItems=async ()=>{
    //     const products=await axios.get("http://localhost:5000/items");
    const [products,updateProducts]=useState([]);
    useEffect(()=>{
      const getItems=async ()=>{
          const items= await axios.get(("http://localhost:5000/items"))
          updateProducts(items.data)
          console.log(items)
      }
      getItems()
    },[])
      return(
        <>
        <div>
      <Header/>
      </div>
      <div className="grid grid-cols-5 justify-items-center align my-10 mx-10 ">
        {
        //this brings products to our homepage
        products.map((item)=>{
            return (<>
            <div key={item._id} className=" flex flex-col items-center justify-items-center h-80 w-60 border-3 border-zinc-400 rounded-md mb-10  ">
            <div className="mt-2 ">
              <img src={item.img}  className="w-45 h-45"/>
            </div>
            <div className="text-sm font-semibold h-10 px-2 my-2">{item.name}</div>
            <div className="flex justify-items-center items-center mb-3 " >
                <div className="mr-6 font-semibold">${item.price}</div>
                <button className="border-2 text-lime-500 font-semibold border-lime-500 rounded-md p-3 ">
                  Add to Cart 
                </button>
            </div>
           
          </div>
        </>
            )
      })
      }
      </div>
      </>
      
      )
  }
export default HomePage