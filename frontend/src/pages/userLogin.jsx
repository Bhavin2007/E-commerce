import { useState } from 'react'
import {Link,useNavigate} from 'react-router'
import loginUser from '#controllers/loginUser.js';

export function UserLogin({userDetails,setUserDetails,setCart}){
    const [phoneNo,setPhoneNo]=useState("");
    const [password,setPassword]=useState("");
    const navigate=useNavigate()// used for programmatic navigation

    return( 
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
        <div className="w-full max-w-md rounded-xl bg-slate-800 p-6">
        <div className="text-center text-4xl font-Arial mt-10 mb-5 ">Login</div>
        <div>
            <form onSubmit={async (event)=>{
                event.preventDefault();//form refresh the page after submission to prevent that becuase we are handling what happens after submission ourselves
                const success=await loginUser(phoneNo,password,userDetails,setUserDetails,setCart);
                if(success){
                    navigate('/');
                }
                }
                }>
                <div className="my-3">
                    <label for="phoneNo"
                     className="ml-3 text-2xl text-white font-Arial ">PhoneNo:</label><br/>
                    <input type="tel" id="phoneNO" name="phoneNo" placeholder="please enter your Phone No" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"
                    onChange={(event)=>{
                        setPhoneNo(event.target.value)
                    }}/>
                </div>
                <div className="my-3">
                    <label for="age"
                    className="ml-3 text-2xl text-white font-Arial ">Password</label><br/>
                    <input type="text" id="age" name="password" placeholder="please enter the Password:" required
                    className=" ml-2 bg-ml-3 pl-2 py-2 text-2xl text-white border-2 border-slate-300 rounded-md bg-slate-900"
                    onChange={(event)=>{
                        setPassword(event.target.value)
                    }}/>
                </div>
                <div className="flex  justify-center items-center gap-5 ">
                    <button type="submit" className=" border-2 border-slate-200  px-5  py-2 text-white rounded-md mt-5 mb-10">
                            Login 
                    </button>
                </div>
            </form>
            <div className="flex justify-center text-sm text-white">
                Don't have an account?
                <Link to="/register" className="text-blue-500 no-underline hover:underline">
                    Register 
                </Link>
            </div>
        </div>
        </div>
    </div>
        
    )
}
export default UserLogin