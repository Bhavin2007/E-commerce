import {Link} from 'react-router'
export function LoginButton({userDetails,cart}){
    if(userDetails){
        return(
        <>
        <button className="border-2 border-slate-800 font-semibold ml-3 mr-4  py-3 px-6 rounded-md ">
          <Link to="/account">
                Account
          </Link>
        </button>
        </>
    );
    }
    else{
        return(
            <>
        <button className="border-2 border-slate-800 font-semibold ml-3 mr-4  py-3 px-6 rounded-md " >
          <Link to="/login">
            Login
          </Link>
        </button>
        </>
        )
    }
}
export default LoginButton;