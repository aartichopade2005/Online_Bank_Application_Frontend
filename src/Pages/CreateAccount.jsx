import axios from 'axios';
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import '../Style/CreateAccount.css';

function CreateAccount() {
let { register, handleSubmit, reset } = useForm();

    let param = useParams();

    async function onAccountCreate(data) {
        try {

            console.log(data);

            let res = await axios.post(
                'http://localhost:8080/account/' + param.id,
                data
            );

            console.log(res);

            alert("Account Created Successfully");

            reset();

        } catch (error) {

            console.log(error);
            alert("Account Creation Failed");

        }
    }

    return (
        <div className="smartbank-wrapper">


    <div className="create-account-section">

        <div className="create-account-card">

                    {/* Heading */}
                    <div className="create-account-heading">

                        <h2>
                            <i className="bi bi-bank2 account-icon"></i>
                            Create Bank Account
                        </h2>

                        <p>
                            Open a new bank account with us
                        </p>

                    </div>

                    {/* Account Form */}
                    <form onSubmit={handleSubmit(onAccountCreate)}>

                        <div className="account-form-grid">

                            {/* Account Number */}
                            <div className="account-field">

                                <label>Account Number</label>

                                <input
                                    type="number"
                                    placeholder="Enter account number"
                                    {...register("accountNumber", {
                                        required: true
                                    })}
                                />

                            </div>

                            {/* Account Type */}
                            <div className="account-field">

                                <label>Account Type</label>

                                <select
                                    {...register("accountType", {
                                        required: true
                                    })}
                                >
                                    <option value="">Select Account Type</option>
                                    <option value="Savings">Savings Account</option>
                                    <option value="Current">Current Account</option>
                                    <option value="Salary">Salary Account</option>
                                </select>

                            </div>

                            {/* Initial Balance */}
                            <div className="account-field full-width">

                                <label>Initial Balance (₹)</label>

                                <input
                                    type="number"
                                    placeholder="Enter initial balance"
                                    min="0"
                                    step="0.01"
                                    {...register("balance", {
                                        required: true,
                                        min: 0
                                    })}
                                />

                            </div>

                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="account-button"
                        >
                            <i className="bi bi-plus-circle"></i>
                            Create Account
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default CreateAccount