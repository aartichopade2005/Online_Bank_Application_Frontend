
import React from 'react';
import Navbar from '../Components/Navbar';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../Components/Footer';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function Home() {

    let {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        mode: "onTouched"
    });

    let navigate = useNavigate();

    async function onlogin(data) {

        // Admin Login
        if (data.username === "admin" && data.password === "12345") {
            alert("Admin Login Successful!");
            navigate("/adminDashBoard");
            reset();
            return;
        }

        // Customer Login
        try {

            let res = await axios.get(
                `http://localhost:8080/customer/${encodeURIComponent(data.username)}/${encodeURIComponent(data.password)}`
            );

            if (res.data && res.data.id) {

                alert("Login Successful!");

                navigate("/customerDashBoard/" + res.data.id);

                reset();

            } else {

                alert("Invalid Username or Password");
            }

        } catch (error) {

            console.log(error);

            alert("Invalid Username or Password");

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

                        {/* Right Side - Login */}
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

                                    {/* Username */}
                                    <div className="mb-3">

                                        <label className="form-label">
                                            Username
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter username"
                                            {...register("username", {
                                                required: "Username is required",
                                                minLength: {
                                                    value: 4,
                                                    message: "Username must contain at least 4 characters"
                                                }
                                            })}
                                        />

                                        {errors.username && (
                                            <small className="login-error">
                                                {errors.username.message}
                                            </small>
                                        )}

                                    </div>

                                    {/* Password */}
                                    <div className="mb-2">

                                        <label className="form-label">
                                            Password
                                        </label>

                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="Enter password"
                                            {...register("password", {
                                                required: "Password is required",
                                                minLength: {
                                                    value: 5,
                                                    message: "Password must contain at least 5 characters"
                                                }
                                            })}
                                        />

                                        {errors.password && (
                                            <small className="login-error">
                                                {errors.password.message}
                                            </small>
                                        )}

                                    </div>

                                    <br />

                                    <button
                                        type="submit"
                                        className="home-login-btn"
                                    >
                                        LOGIN
                                    </button>

                                </form>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default Home;
