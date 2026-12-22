import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import Register from './Pages/Register'
import ForgotPassword from './Pages/ForgotPassword'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import AdminDashBoard from './Pages/AdminDashBoard'
import Profile from './Pages/Profile'
import CreateAccount from './Pages/CreateAccount'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/forgot-password" element={<ForgotPassword/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/adminDashBoard" element={<AdminDashBoard/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/profile/:username/:password" element={<Profile/>} />
        <Route path="/createAccount/:id" element={<CreateAccount/>} />
        
      </Routes>
       <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
