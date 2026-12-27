import { Link } from "react-router"
import { useState,useEffect } from "react"
import axios from 'axios'
export function Header({matchedItems,setMatchedItems}){

    const [query,setQuery]=useState("")
    useEffect(()=>{
        const searchItem=async ()=>{
            if(!query || query.trim()===""){
                setMatchedItems([])
                return 
            }
            try{
                const res=await axios.get("http://localhost:5000/searchItem",{
                        params:{query:query}
                    })
                    setMatchedItems(res.data)
            }catch{
                console.log("item not found");
            }  
        }
        searchItem();
    },[query])
    return(
        <>
        <Link to="/search" className="grow flex " >
        <input type="Text" name="searchedItem" placeholder="Search Item"
        className="flex px-5 py-2 bg-gray-100 text-gray-500 text-2xl border-2 border-slate-800 rounded-md mx-5 grow"
        onChange={(event)=>{
            console.log(event.target.value);
            event.target.value ? setQuery(event.target.value):setQuery(null)
        }}/> 
        </Link>
        </>
            // <div className="flex  items-center justify-center px-4 h-30 ">
                
            // </div>
    )
}
export default Header