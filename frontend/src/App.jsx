import {Routes,Route} from 'react-router'
import  HomePage from './pages/homePage.jsx'
import  UserLogin  from './pages/userLogin.jsx';
import CheckoutPage from './pages/checkoutPage.jsx';
import CreateItem from '#pages/createItemPage.jsx';

export function App(){
  return(
  <Routes>
    <Route path="/" element={ <HomePage/> }/>
    <Route path="login" element={<UserLogin/>} />
    <Route path="checkout" element={<CheckoutPage/>} />
    <Route path="createItem" element={<CreateItem/>}/>
  </Routes>
  );
}
export default App