import axios from 'axios'

export const updateItem=async (event,itemid)=>{
    event.preventDefault();
    const formData=new FormData(event.target);

    const updatedDet= {
        name: formData.get("name"),
        category: formData.get("category"),
        brand: formData.get("brand"),
        price: formData.get("price"),
        description: formData.get("description"),
        stock: formData.get("stock")
    };
    console.log(updatedDet)
    try{
        await axios.patch(`http://localhost:5000/adminUpdate/${itemid}`,updatedDet);
        return true;
    }catch{
        return false;
    }
}

export const deleteItem=async(itemid,setAllItems)=>{
    try{
        await axios.delete(`http://localhost:5000/adminDelete/${itemid}`)
        // const res= await axios.get("http://localhost:5000/adminItems") if i use this then i will face an issue while updating my search page and hence i have to locally update the state to prevent creating new fucntion for each of these functionalities
        //react allows to access the previous state in the setItems function
        setAllItems((prev)=>{
            return prev.filter((item)=>{
               return item._id!=itemid
            })
        }
        )
    }catch(err){
        console.log(err.message);
    }
}
export const archiveItem=async(itemid,setAllItems)=>{
    try{
        await axios.patch(`http://localhost:5000/adminArchive/${itemid}`)
        setAllItems((prev)=>{
            return prev.map((item)=>{
               if(item._id===itemid){
                    return {...item,archive:true}
               }
               return item
            })
        })
    }catch(err){
        console.log(err.message);
    }
}
export const unarchiveItem=async(itemid,setAllItems)=>{
    try{
        await axios.patch(`http://localhost:5000/adminUnarchive/${itemid}`)
        setAllItems((prev)=>{
            return prev.map((item)=>{
               if(item._id===itemid){
                    return {...item,archive:false}
               }
               return item
            })
        })
    }catch(err){
        console.log(err.message);
    }
}

