// import { AspectRatio } from "@/components/ui/aspect-ratio";
export function CreateItem(){
    
    const labelStyles= " ml-3 text-2xl text-white font-Arial"
    const inputBoxStyles=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900" 
    return(
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
            <div className="w-full max-w-md rounded-xl bg-slate-800 p-6">
        <div className="text-center text-4xl font-Arial mt-10 mb-5 ">Login</div>
        <div>
            <form action="http://localhost:5000/additem" method="POST">
                <div className="my-3">
                    <label for="itemName"
                    className="ml-3 text-2xl text-white font-Arial ">Name</label><br/>
                    <input type="text" id="itemName" name="name" placeholder="Please enter you Item Name:" required
                     className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900" />
                </div>
                <div className="my-3">
                    <label for="category"
                    className="ml-3 text-2xl text-white font-Arial ">Category</label><br/>
                    <input type="text" id="fname" name="category" placeholder="please enter category" 
                      className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="age"
                    className="ml-3 text-2xl text-white font-Arial ">Brand</label><br/>
                    <input type="text" id="age" name="brand" placeholder="please enter brand name" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="mail"
                    className="ml-3 text-2xl text-white font-Arial ">Price</label><br/>
                    <input type="number" id="mail" name="price" placeholder="please enter your price:" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="phoneNo"
                     className="ml-3 text-2xl text-white font-Arial ">Description</label><br/>
                    <input type="text" id="phoneNO" name="description" placeholder="please enter description" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="phoneNo"
                     className="ml-3 text-2xl text-white font-Arial ">Stock</label><br/>
                    <input type="number" id="phoneNO" name="stock" placeholder="please enter stock" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="phoneNo"
                     className="ml-3 text-2xl text-white font-Arial ">Rating</label><br/>
                    <input type="number" id="phoneNO" name="rating" placeholder="please enter rating" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="flex justify-center">
                    <input type="submit" className="align-center bg-slate-800 px-2 py-2 text-white rounded-md mt-5 mb-10"/>
                </div>
                    
            </form>
        </div>
        </div>
    </div>
        
    )
}
export default CreateItem