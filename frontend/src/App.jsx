import { Route, Routes } from "react-router-dom"
import Navbar from "./components/navbar/Navbar.jsx"
import Home from "./pages/Home/Home.jsx"
import Cart from "./pages/Cart/Cart.jsx"
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder.jsx"
import Footer from "./components/footer/Footer.jsx"
import { useState } from "react"
import LoginPopup from "./components/LoginPopup/LoginPopup.jsx"
import Verify from "./pages/verify/Verify.jsx"
import MyOrders from "./pages/myorders/MyOrders.jsx"



function App() {
const [showLogin,setShowLogin] = useState(false)

  return (
    <>
    {
      showLogin ? <LoginPopup setShowLogin={setShowLogin}/> :<></>
    }
     <div className="app">
      <Navbar setShowLogin={setShowLogin}/>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/order" element={<PlaceOrder/>}/>
        <Route path="/verify" element={<Verify/>}/>
        <Route path="/myorders" element={<MyOrders/>}/>
        

       </Routes>

   
    </div>
    <Footer/>
    </>
   
  )
}

export default App
