import logout from '#controllers/logout.js'
import { Link } from 'react-router'
export function AccountPage({userDetails,setUserDetails,setCart}){
    return(
        <>
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
        <div  className='w-full max-w-md rounded-xl bg-slate-800 p-6 justify-center align-items'>
            <div className='text-white text-4xl mb-8 text-center '>
                Acount Details 
            </div> 

        <div className='text-3xl  my-3 text-white '>Name: {userDetails.firstName} {userDetails.lastName}</div>
        <div className='text-3xl  my-3 text-white '>Age: {userDetails.age}</div>
        <div className='text-3xl  my-3 text-white '>Email: {userDetails.email}</div>
        <div className='text-3xl  my-3 text-white '>Phone No.: {userDetails.phoneNo}</div>
        <div className='text-center mt-10  '>
        <Link to="/">
            <button className="px-5 py-3 text-white text-3xl border-2 rounded-md " onClick={()=>{
                logout(setUserDetails,setCart);
            }}>
                Logout
            </button>
        </Link>
        </div>
        </div>
        </div>
        </>
    )
}
export default AccountPage