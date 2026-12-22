import axios from 'axios';
import React from 'react'
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import '../Style/Register.css';

function Register() {

    let {register,handleSubmit} = useForm()

     async function onFormSubmit(data) {
        try {
            console.log(data);

            await axios.post('http://localhost:8080/customer', data);

            alert("Register successful");

        } catch (error) {
            console.log(error);
            alert("Registration failed");
        }
    }


  return (


<div className="register-page">

    {/* Navbar */}
    {/* <Navbar /> */}

    {/* Registration Section */}
    <div className="register-container">

        <div className="register-card">

            {/* Heading */}
            <div className="register-heading">

                <h2>
                    <i className="bi bi-people-fill register-icon"></i>
                    Customer Registration
                </h2>

                <p>
                    Create your account to start banking with SmartBank
                </p>

            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit(onFormSubmit)}>

                <div className="register-form-grid">

                    <div className="register-field">
                        <label>First Name</label>
                        <input
                            type="text"
                            placeholder="Enter first name"
                            {...register("firstName")}
                        />
                    </div>

                    <div className="register-field">
                        <label>Last Name</label>
                        <input
                            type="text"
                            placeholder="Enter last name"
                            {...register("lastName")}
                        />
                    </div>

                    <div className="register-field">
                        <label>Date of Birth</label>
                        <input
                            type="date"
                            {...register("dateOfBirth")}
                        />
                    </div>

                    <div className="register-field">
                        <label>Gender</label>

                        <div className="gender-options">

                            <label>
                                <input
                                    type="radio"
                                    {...register("gender")}
                                    value="Female"
                                />
                                Female
                            </label>

                            <label>
                                <input
                                    type="radio"
                                    {...register("gender")}
                                    value="Male"
                                />
                                Male
                            </label>

                        </div>
                    </div>

                    <div className="register-field">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter email"
                            {...register("email")}
                        />
                    </div>

                    <div className="register-field">
                        <label>Contact</label>
                        <input
                            type="number"
                            placeholder="Enter contact number"
                            {...register("contact")}
                        />
                    </div>

                    <div className="register-field">
                        <label>Username</label>
                        <input
                            type="text"
                            placeholder="Create username"
                            {...register("username")}
                        />
                    </div>

                    <div className="register-field">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Create password"
                            {...register("password")}
                        />
                    </div>

                    <div className="register-field full-width">
                        <label>Address</label>
                        <input
                            type="text"
                            placeholder="Enter address"
                            {...register("address")}
                        />
                    </div>

                </div>

                <button type="submit" className="register-button">
                    <i className="bi bi-person-plus-fill"></i>
                    REGISTER
                </button>

                <p className="login-link">
                    Already have an account? <Link to="/login">Login here</Link>
                </p>

            </form>

        </div>

    </div>

   

</div>









    );
}

export default Register;