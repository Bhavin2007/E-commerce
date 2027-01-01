import AddToCart from "#components/addTocart.jsx";
const images = import.meta.glob(
    "/src/assets/*",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);
export function UserPage({products,userDetails,cart,setCart}){
    return(
        <>
        <div className="grid grid-cols-5 justify-items-center align my-15 mx-10 ">
      {
      //if the user is not the admin 
      //this brings products to our homepage
    products.map((item)=>{
        return (
        <div key={item._id} className=" flex flex-col items-center justify-items-center h-80 w-60 border-3 border-zinc-400 rounded-md mb-10  ">
        <div className="mt-2 ">
        <img src={images[item.img]}  className="w-45 h-45"/>
        </div>
        <div className="text-sm font-semibold h-10 px-2 my-2">{item.name}</div>
        <div className="flex justify-items-center items-center mb-3 " >
            <div className="mr-6 font-semibold">₹{item.price}</div>
            <AddToCart item={item} userDetails={userDetails} cart={cart} setCart={setCart}  />
        </div>
        </div>
        )
    })
    }
    </div>
    </>
    )
     
}
export default UserPage