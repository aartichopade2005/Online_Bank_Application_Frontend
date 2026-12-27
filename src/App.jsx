import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Register from './Pages/Register'
import ForgotPassword from './Pages/ForgotPassword'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import AdminDashBoard from './Pages/AdminDashBoard'
import Profile from './Pages/Profile'
import CreateAccount from './Pages/CreateAccount'
import CustomerDashBoard from './Pages/CustomerDashBoard'
import Deposit from './Pages/Deposit'
import Withdraw from './Pages/Withdraw'
import TransactionHistory from './Pages/TransactionHistory'
import CustomerDetails from './Pages/CustomerDetails'
import UpdateCustomerByAdmin from './Pages/UpdateCustomerByAdmin'
import AllCustomerDetails from './Pages/AllCustomerDetails'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Home/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/forgot-password" element={<ForgotPassword/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/adminDashBoard" element={<AdminDashBoard/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/profile/:customerId" element={<Profile/>} />
        <Route path="/createAccount/:id" element={<CreateAccount/>} />
        <Route path="/customerDashBoard/:customerId" element={<CustomerDashBoard/>} />
        
        <Route path="/deposit/:accountNumber" element={<Deposit/>} />
        <Route path="/withdraw/:accountNumber" element={<Withdraw/>} />
        <Route path="/transactionHistory/:accountNumber" element={<TransactionHistory/>} />
        <Route path="/customerDetails/:accountNumber" element={<CustomerDetails/>} />
        <Route path="/UpdateCustomerByAdmin/:custId" element={<UpdateCustomerByAdmin/>} />
        <Route path="/allCustomerDetails" element={<AllCustomerDetails/>} />
      </Routes>
       <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
