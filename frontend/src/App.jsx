import {Routes,Route} from 'react-router'
import  HomePage from './pages/homePage.jsx'
import  UserLogin  from './pages/userLogin.jsx';
import CheckoutPage from './pages/checkoutPage.jsx';
import CreateItem from '#pages/createItemPage.jsx';
import SearchPage from '#pages/searchPage.jsx';
export function App(){
  return(
  <Routes>
    <Route path="/" element={ <HomePage/> }/>
    <Route path="login" element={<UserLogin/>} />
    <Route path="checkout" element={<CheckoutPage/>} />
    <Route path="createItem" element={<CreateItem/>}/>
    <Route path="search" element={<SearchPage/>}/>
  </Routes>
  );
}
export default App