import { Link } from "react-router"
export function Header(){
    return(
        <>
        <Link to="/search" className="grow flex " >
        <input type="Text" name="searchedItem" placeholder="Search Item"
        className="flex px-5 py-2 bg-gray-100 text-gray-500 text-2xl border-2 border-slate-800 rounded-md mx-5 grow"/>
        </Link>
        </>
            // <div className="flex  items-center justify-center px-4 h-30 ">
                
            // </div>
    )
}
export default Header