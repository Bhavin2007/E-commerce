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

export const deleteItem=async(itemid)=>{
    try{
        await axios.delete(`http://localhost:5000/adminDelete/${itemid}`)
    }catch(err){
        console.log(err.message);
    }
}
export const archiveItem=async(itemid)=>{
    try{
        await axios.patch(`http://localhost:5000/adminArchive/${itemid}`)
    }catch(err){
        console.log(err.message);
    }
}
export const unarchiveItem=async(itemid)=>{
    try{
        await axios.patch(`http://localhost:5000/adminUnarchive/${itemid}`)
    }catch(err){
        console.log(err.message);
    }
}

