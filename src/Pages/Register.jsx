
import '../Style/Register.css';
import axios from 'axios';
import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import '../Style/Register.css';

function Register() {

    let {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        mode: "onTouched"
    });

    async function onFormSubmit(data) {
        try {
            console.log(data);

            await axios.post(
                'http://localhost:8080/customer',
                data
            );

            alert("Registration successful!");
            reset();

        } catch (error) {
            console.log(error);
            alert("Registration failed");
        }
    }

    return (
        <div className="register-page">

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

                            {/* First Name */}
                            <div className="register-field">
                                <label>First Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter first name"
                                    {...register("firstName", {
                                        required: "First name is required",
                                        pattern: {
                                            value: /^[A-Za-z ]+$/,
                                            message: "Only letters are allowed"
                                        },
                                        minLength: {
                                            value: 2,
                                            message: "Minimum 2 characters required"
                                        }
                                    })}
                                />
                                {errors.firstName && <small className="field-error">{errors.firstName.message}</small>}
                            </div>

                            {/* Last Name */}
                            <div className="register-field">
                                <label>Last Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter last name"
                                    {...register("lastName", {
                                        required: "Last name is required",
                                        pattern: {
                                            value: /^[A-Za-z ]+$/,
                                            message: "Only letters are allowed"
                                        },
                                        minLength: {
                                            value: 2,
                                            message: "Minimum 2 characters required"
                                        }
                                    })}
                                />
                                {errors.lastName && <small className="field-error">{errors.lastName.message}</small>}
                            </div>

                            {/* Date of Birth */}
                            <div className="register-field">
                                <label>Date of Birth</label>
                                <input
                                    type="date"
                                    {...register("dateOfBirth", {
                                        required: "Date of birth is required",
                                        validate: value =>
                                            new Date(value) <= new Date() ||
                                            "Date of birth cannot be in the future"
                                    })}
                                />
                                {errors.dateOfBirth && <small className="field-error">{errors.dateOfBirth.message}</small>}
                            </div>

                            {/* Gender */}
                            <div className="register-field">
                                <label>Gender</label>

                                <div className="gender-options">
                                    <label>
                                        <input
                                            type="radio"
                                            value="Female"
                                            {...register("gender", {
                                                required: "Please select gender"
                                            })}
                                        />
                                        Female
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            value="Male"
                                            {...register("gender", {
                                                required: "Please select gender"
                                            })}
                                        />
                                        Male
                                    </label>
                                </div>

                                {errors.gender && <small className="field-error">{errors.gender.message}</small>}
                            </div>

                            {/* Email */}
                            <div className="register-field">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter email"
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: "Enter a valid email address"
                                        }
                                    })}
                                />
                                {errors.email && <small className="field-error">{errors.email.message}</small>}
                            </div>

                            {/* Contact */}
                            <div className="register-field">
                                <label>Contact</label>
                                <input
                                    type="tel"
                                    maxLength="10"
                                    placeholder="Enter 10-digit contact number"
                                    {...register("contact", {
                                        required: "Contact number is required",
                                        pattern: {
                                            value: /^[6-9]\d{9}$/,
                                            message: "Enter a valid 10-digit mobile number"
                                        }
                                    })}
                                />
                                {errors.contact && <small className="field-error">{errors.contact.message}</small>}
                            </div>

                            {/* Aadhaar */}
                            <div className="register-field">
                                <label>Aadhaar Card Number</label>
                                <input
                                    type="text"
                                    maxLength="12"
                                    placeholder="Enter 12-digit Aadhaar number"
                                    {...register("aadharCardNo", {
                                        required: "Aadhaar number is required",
                                        pattern: {
                                            value: /^\d{12}$/,
                                            message: "Aadhaar must contain exactly 12 digits"
                                        }
                                    })}
                                />
                                {errors.aadharCardNo && <small className="field-error">{errors.aadharCardNo.message}</small>}
                            </div>

                            {/* PAN */}
                            <div className="register-field">
                                <label>PAN Card Number</label>
                                <input
                                    type="text"
                                    maxLength="10"
                                    placeholder="Enter PAN card number"
                                    {...register("panCardNo", {
                                        required: "PAN number is required",
                                        pattern: {
                                            value: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
                                            message: "Enter a valid PAN format (ABCDE1234F)"
                                        },
                                        setValueAs: value => value.toUpperCase()
                                    })}
                                />
                                {errors.panCardNo && <small className="field-error">{errors.panCardNo.message}</small>}
                            </div>

                            {/* Profile Image */}
                            <div className="register-field full-width">
                                <label>Profile Image URL (Optional)</label>
                                <input
                                    type="url"
                                    placeholder="Enter JPG or PNG image URL"
                                    {...register("image", {
                                        validate: value => {
                                            if (!value) return true;

                                            try {
                                                const url = new URL(value);
                                                return /\.(jpg|jpeg|png)$/i.test(url.pathname)
                                                    || "Only JPG, JPEG or PNG image URLs are allowed";
                                            } catch {
                                                return "Enter a valid image URL";
                                            }
                                        }
                                    })}
                                />
                                {errors.image && <small className="field-error">{errors.image.message}</small>}
                            </div>

                            {/* Username */}
                            <div className="register-field">
                                <label>Username</label>
                                <input
                                    type="text"
                                    placeholder="Create username"
                                    {...register("username", {
                                        required: "Username is required",
                                        minLength: {
                                            value: 4,
                                            message: "Minimum 4 characters required"
                                        },
                                        maxLength: {
                                            value: 20,
                                            message: "Maximum 20 characters allowed"
                                        },
                                        pattern: {
                                            value: /^[A-Za-z0-9_]+$/,
                                            message: "Only letters, numbers and underscore allowed"
                                        }
                                    })}
                                />
                                {errors.username && <small className="field-error">{errors.username.message}</small>}
                            </div>

                            {/* Password */}
                            <div className="register-field">
                                <label>Password</label>
                                <input
                                    type="password"
                                    placeholder="Create password"
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: {
                                            value: 8,
                                            message: "Minimum 8 characters required"
                                        },
                                        pattern: {
                                            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).+$/,
                                            message: "Use uppercase, lowercase, number and special character"
                                        }
                                    })}
                                />
                                {errors.password && <small className="field-error">{errors.password.message}</small>}
                            </div>

                            {/* Address */}
                            <div className="register-field full-width">
                                <label>Address</label>
                                <input
                                    type="text"
                                    placeholder="Enter address"
                                    {...register("address", {
                                        required: "Address is required",
                                        minLength: {
                                            value: 10,
                                            message: "Address must contain at least 10 characters"
                                        }
                                    })}
                                />
                                {errors.address && <small className="field-error">{errors.address.message}</small>}
                            </div>

                        </div>

                        <button type="submit" className="register-button">
                            <i className="bi bi-person-plus-fill"></i>
                            REGISTER
                        </button>

                        <p className="login-link">
                            Already have an account? <Link to="/">Login here</Link>
                        </p>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Register;
