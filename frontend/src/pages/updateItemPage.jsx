import { useState,useEffect } from "react"
import { useParams } from "react-router";
// import axios from 'axios'
import api from "../../axios";
import { useNavigate } from "react-router";
import { updateItem } from "#controllers/adminFunctions.js";
// import { AspectRatio } from "@/components/ui/aspect-ratio";
export function UpdateItem(){
    const itemid=useParams().itemid
    // console.log(itemid)
    const [itemDetails,setItemDetails]=useState([]);
    useEffect(()=>{
        const getItemDetails=async ()=>{
            try{
                const res=await api.get(`/item/${itemid}`)
                // console.log(res.data)
                setItemDetails(res.data)
            }catch(err){
                console.log(err.message)
            }
        }
        getItemDetails()
    },[])
   
    const navigate=useNavigate();
    // const onChangeHandler=(event)=>{

    // }
    // const labelStyles= " ml-3 text-2xl text-white font-Arial"
    // const inputBoxStyles=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900" 
    return(
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
            <div className="w-full max-w-md rounded-xl bg-slate-800 p-6">
        <div className="text-center text-white text-4xl font-Arial mt-10 mb-5 ">Update Item</div>
        <div>
            <form onSubmit ={()=>{
                if(updateItem(event,itemid)){
                    navigate('/')
                }
            }}>
                <div className="my-3">
                    <label for="itemName"
                    className="ml-3 text-2xl text-white font-Arial ">Name</label><br/>
                    <input type="text" id="itemName" name="name"  defaultValue={itemDetails.name}  placeholder="Please enter you Item Name:" required
                     className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900" />
                </div>
                <div className="my-3">
                    <label for="category"
                    className="ml-3 text-2xl text-white font-Arial ">Category</label><br/>
                    <input type="text" id="fname" name="category" defaultValue={itemDetails.category} placeholder="please enter category" 
                      className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="age"
                    className="ml-3 text-2xl text-white font-Arial ">Brand</label><br/>
                    <input type="text" id="age" name="brand"  defaultValue={itemDetails.brand} placeholder="please enter brand name" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="mail"
                    className="ml-3 text-2xl text-white font-Arial ">Price</label><br/>
                    <input type="number" id="mail" name="price"  defaultValue={itemDetails.price} placeholder="please enter your price:" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="phoneNo"
                     className="ml-3 text-2xl text-white font-Arial ">Description</label><br/>
                    <textarea type="text" id="phoneNO" name="description" defaultValue={itemDetails.description} placeholder="please enter description" required
                    className=" ml-2 h-40 w-90 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="phoneNo"
                     className="ml-3 text-2xl text-white font-Arial ">Stock</label><br/>
                    <input type="number" id="phoneNO" name="stock" defaultValue={itemDetails.stock}  placeholder="please enter stock" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="flex justify-center">
                    <button type="submit" className="align-center text-2xl  border-2 px-4 py-2 text-white rounded-md mt-5 mb-10">
                        update
                    </button>
                </div>
                    
            </form>
        </div>
        </div>
    </div>
        
    )
}
export default UpdateItem