
import logout from '#controllers/logout.js'
import { Link } from 'react-router'
export function AccountPage({setUserDetails}){
    return(
        <>
        <div>hello world</div>
        <Link to="/">
            <button className="px-5 py-3 text-3xl border-2 rounded-md " onClick={()=>{
                logout(setUserDetails);
            }}>
                Logout
            </button>
        </Link>
        </>
    )
}
export default AccountPage