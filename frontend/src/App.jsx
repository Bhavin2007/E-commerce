import {Routes,Route} from 'react-router'
import  HomePage from './pages/homePage.jsx'
import  UserLogin  from './pages/userLogin.jsx';
import CheckoutPage from './pages/checkoutPage.jsx';
import  UpdateItem  from '#pages/updateItemPage.jsx';
import SearchPage from '#pages/searchPage.jsx';
import Register from '#pages/registerPage.jsx';
import AccountPage from '#pages/accountPage.jsx';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';

export function App(){
  const [userDetails,setUserDetails]=useState(null);
  const [cart,setCart]=useState([]);
  
  useEffect(()=>{
    const getExistingUser= async ()=>{
      try{
        const res= await axios.post("http://localhost:5000/auth",{},{withCredentials:true}) // we are sending cookies to the backend while making the request
        // console.log(res.data.user._doc)
        setUserDetails(res.data.user._doc)
        const res2=await axios.get(`http://localhost:5000/getcart/${res.data.user._doc._id}`)
        setCart(res2.data.cartitems)
      }catch(err){
        console.log(err.message)
      }
    }
    getExistingUser()
  },[])

  return(
  <Routes>
    <Route path="/" element={ <HomePage userDetails={userDetails} cart={cart} setCart={setCart} /> }/>
    <Route path="login" element={<UserLogin userDetails={userDetails} setUserDetails={setUserDetails} setCart={setCart}/>} />
    <Route path="checkout" element={<CheckoutPage userDetails={userDetails}  cart={cart} setCart={setCart} />} />
    <Route path="updateItem/:itemid" element={<UpdateItem userDetails={userDetails} setUserDetails={setUserDetails} cart={cart} setCart={setCart}/>}/>
    <Route path="search" element={<SearchPage userDetails={userDetails} cart={cart} setCart={setCart}/>}/>
    <Route path="register" element={<Register userDetails={userDetails} setUserDetails={setUserDetails} cart={cart} setCart={setCart}/>}/>
    <Route path="account" element={<AccountPage userDetails={userDetails} setUserDetails={setUserDetails} setCart={setCart}/>}/>
  </Routes>
  );
}
export default App