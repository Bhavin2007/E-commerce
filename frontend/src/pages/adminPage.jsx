import { useEffect } from "react"
// import axios from 'axios'
import api from "../../axios"
import { useState } from "react"
import {Link} from 'react-router'
import {deleteItem,archiveItem,unarchiveItem } from "#controllers/adminFunctions.js"

const images = import.meta.glob(
    "/src/assets/*",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

export function AdminPage(){
    const [Allitems,setAllItems]=useState([])
    useEffect(()=>{
        const getAllItems=async()=>{
            const res= await api.get("/adminItems")
            setAllItems(res.data)
            // console.log(res.data)
        }
        getAllItems();
    },[])
    return(
        <>
        <div className="text-center text-5xl font-semibold mt-10">Admin Page</div>
        <div className="grid grid-cols-5 justify-items-center align my-15 mx-10 ">
                { 
                //this brings products to our homepage
                Allitems.map((item)=>{
                    return (
                    <div key={item._id} className=" flex flex-col items-center justify-items-center  w-60 border-3 border-zinc-400 rounded-md mb-10  ">
                    <div className="mt-2 ">
                    <img src={images[item.img]}  className="w-45 h-45"/>
                    </div>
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
                            unarchiveItem(item._id,setAllItems);
                         }} >
                         Unarchive
                        </button>:
                         <button className="border-2 text-amber-500  font-semibold border-amber-500 rounded-md p-3 mx-4 " onClick={()=>{
                            archiveItem(item._id,setAllItems);
                         }} >
                         Archive
                        </button>}
                    </div>
                    <div className="flex justify-items-center items-center mb-3 " >
                        <button className="border-2 text-red-800 font-semibold border-red-800 rounded-md p-3 " onClick={()=>{
                            deleteItem(item._id,setAllItems);
                        }} >
                         Delete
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
export default AdminPage