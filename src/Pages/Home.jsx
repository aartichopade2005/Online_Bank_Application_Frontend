import React, { useState } from 'react'
import Navbar from '../Components/Navbar'
import { Link, useNavigate } from 'react-router-dom'
import Footer from '../Components/Footer'
import { useForm } from 'react-hook-form';
import axios from 'axios';

function Home() {

  let {register,handleSubmit,reset} = useForm();

  let [username, setUsername] = useState();

  let [password, setPassword] = useState();
  let naviagte = useNavigate()

  

   async function onlogin(data)
  {
   
    let res = await axios.get(`http://localhost:8080/customer/${data.username}/${data.password}`)
    console.log(res.data);
    
    setUsername(res.data.username);
    setPassword(res.data.password)

     //Admin login
     if(data.username === "admin" && data.password == 1234)
    {
      alert("Login Successful...!!")
      naviagte("/adminDashBoard");
      reset()
    }
    
    else if(data.username === username && data.password === password)
    {
      alert("Login Successful...!!")
      naviagte("/profile/"+data.username+"/"+data.password);
    }
    else
    {
       // 3. Invalid Login
      alert("Invalid Username or Password...!!")
      naviagte("/");
      reset();

    }
  }
   
  


  return (
      <div className="smartbank-wrapper">

      

      <section className="home-section">
        <div className="container-fluid">
          <div className="row align-items-center">

            {/* Left Side */}
            <div className="col-lg-6 home-left">

              <h1>Welcome to SmartBank</h1>

              <p className="home-description">
                Your money, our responsibility. Experience
                simple, secure and smart banking.
              </p>

              <div className="bank-image">
                <i className="bi bi-bank"></i>
              </div>

              <div className="bank-features">
                <span>
                  <i className="bi bi-check-circle-fill"></i>
                  Secure Banking
                </span>

                <span>
                  <i className="bi bi-check-circle-fill"></i>
                  Easy Transactions
                </span>

                <span>
                  <i className="bi bi-check-circle-fill"></i>
                  24/7 Access
                </span>
              </div>

            </div>

            {/* Right Side - Login Preview */}
            <div className="col-lg-6 home-right">

              <div className="home-login-card">

                <div className="user-icon">
                  <i className="bi bi-person-fill"></i>
                </div>

                <h2>Welcome Back!</h2>

                <p className="login-description">
                  Login to your account
                </p>

                <form onSubmit={handleSubmit(onlogin)}>

                  <div className="mb-3">
                    <label className="form-label">
                      Username
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter username"
                      {...register("username")}
                    />
                  </div>

                  <div className="mb-2">
                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter password"
                      {...register("password")}
                    />
                  </div>

                  {/* <div className="forgot-link">
                    <Link to="/forgot-password">
                      Forgot Password?
                    </Link>
                  </div> */}<br/>

                   <button type="submit" className="home-login-btn"> LOGIN </button>

                </form>

              </div>

            </div>

          </div>
        </div>
      </section>

     

    </div>
  )
}

export default Home


