import {Routes,Route} from 'react-router'
import  HomePage from './pages/homePage.jsx'
import  UserLogin  from './pages/userLogin.jsx';
import CheckoutPage from './pages/checkoutPage.jsx';
import CreateItem from '#pages/createItemPage.jsx';
import SearchPage from '#pages/searchPage.jsx';
import Register from '#pages/registerPage.jsx';
import { useState } from 'react';
export function App(){
  const [userDetails,setUserDetails]=useState(null);
  const [cart,setCart]=useState(null);

  return(
  <Routes>
    <Route path="/" element={ <HomePage userDetails={userDetails} setUserDetails={setUserDetails} cart={cart} setCart={setCart} /> }/>
    <Route path="login" element={<UserLogin userDetails={userDetails} setUserDetails={setUserDetails} cart={cart} setCart={setCart}/>} />
    <Route path="checkout" element={<CheckoutPage userDetails={userDetails}  cart={cart} />} />
    <Route path="createItem" element={<CreateItem userDetails={userDetails} setUserDetails={setUserDetails} cart={cart} setCart={setCart}/>}/>
    <Route path="search" element={<SearchPage userDetails={userDetails} setUserDetails={setUserDetails} cart={cart} setCart={setCart}/>}/>
    <Route path="register" element={<Register userDetails={userDetails} setUserDetails={setUserDetails} cart={cart} setCart={setCart}/>}/>
  </Routes>
  );
}
export default App