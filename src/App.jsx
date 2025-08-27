import './App.css'
import Header from './Components/Header';
import Footer from './Components/Footer';
import { Route, Routes } from 'react-router-dom';
import LandingPage from './Pages/LandingPage';
import Products from './Pages/Products';
import ViewProducts from './Pages/ViewProducts';
import Pnf from './Pages/Pnf';
import Wishlist from './Pages/Wishlist';
import Cart from './Pages/Cart';
function App() {


  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/viewProduct/:id' element={<ViewProducts/>}/>
          <Route path='/wishlist' element={<Wishlist/>}/>
            <Route path='/cart' element={<Cart/>}/>
        <Route path='*' element={<Pnf/>}/>
      </Routes>
    <Footer/>
    </>
  )
}

export default App
