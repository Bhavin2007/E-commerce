// import { AspectRatio } from "@/components/ui/aspect-ratio";
import { useNavigate } from "react-router"
import { registerUser } from "#controllers/register.js";
export function Register (){
    const navigate=useNavigate();
    // const labelStyles= " ml-3 text-2xl text-white font-Arial"
    // const inputBoxStyles=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900" 
    return( 
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
            <div className="w-full max-w-md rounded-xl bg-slate-800 p-6">
        <div className="text-center text-white text-4xl font-Arial mt-10 mb-5 ">Register</div>
        <div>
            <form onSubmit={(event)=>{
                if(registerUser(event)){
                    navigate('/')
                }
            }}>
                <div className="my-3">
                    <label for="fname"
                    className="ml-3 text-2xl text-white font-Arial ">First Name</label><br/>
                    <input type="text" id="fname" name="firstName" placeholder="Please enter you First Name:" required
                     className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900" />
                </div>
                <div className="my-3">
                    <label for="lname"
                    className="ml-3 text-2xl text-white font-Arial ">Last Name:</label><br/>
                    <input type="text" id="fname" name="lastName" placeholder="please enter you Last Name:" 
                      className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="age"
                    className="ml-3 text-2xl text-white font-Arial ">Age:</label><br/>
                    <input type="text" id="age" name="age" placeholder="please enter age:" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="age"
                    className="ml-3 text-2xl text-white font-Arial ">Password</label><br/>
                    <input type="text" id="age" name="password" placeholder="please enter the Password:" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="mail"
                    className="ml-3 text-2xl text-white font-Arial ">Email:</label><br/>
                    <input type="email" id="mail" name="email" placeholder="please enter your email:" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="my-3">
                    <label for="phoneNo"
                     className="ml-3 text-2xl text-white font-Arial ">PhoneNo:</label><br/>
                    <input type="tel" id="phoneNO" name="phoneNo" placeholder="please enter your Phone No.:" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"/>
                </div>
                <div className="flex justify-center">
                    <button type="submit" className=" border-2 border-slate-200  px-5  py-2 text-white rounded-md mt-5 mb-10">
                        Register 
                    </button>
                </div>    
            </form>
        </div>
        </div>
    </div>
        
    )
}
export default Register 