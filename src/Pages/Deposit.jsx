
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useParams } from 'react-router-dom';
import '../Style/Deposit.css';

function Deposit() {

    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const param = useParams();

    const [account, setAccount] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Fetch Account Details
    async function getAccountByAccNo() {
        try {
            const res = await axios.get(
                `http://localhost:8080/account/accNo/${param.accountNumber}`
            );

            console.log("Account Details:", res.data);
            setAccount(res.data);

        } catch (err) {
            console.error(err);
            setError("Unable to load account details.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getAccountByAccNo();
    }, [param.accountNumber]);

    // Deposit Amount
    async function deposit(data) {

        try {
            setMessage("");
            setError("");

            const amount = Number(data.depositAmount);

            if (!account || amount <= 0) {
                setError("Please enter a valid deposit amount.");
                return;
            }

            const res = await axios.post(
                `http://localhost:8080/TransactionHistory/deposit/${param.accountNumber}/${amount}`
            );

            console.log("Deposit Response:", res.data);

            // Update balance after successful deposit
            setAccount(prev => ({
                ...prev,
                balance: Number(prev.balance) + amount
            }));

            setMessage(`₹ ${amount.toFixed(2)} deposited successfully!`);

            reset({ depositAmount: "" });

        } catch (err) {
            console.error(err);
            setError("Deposit failed. Please try again.");
        }
    }

    if (loading) {
        return <h3 className="deposit-loading">Loading Account Details...</h3>;
    }

    if (error && !account) {
        return <h3 className="deposit-error">{error}</h3>;
    }

    return (

        <div className="smartbank-wrapper">

            <div className="deposit-page">

                <div className="deposit-card">

                    {/* Heading */}
                    <div className="deposit-heading">

                        <h2>
                            <i className="bi bi-cash-stack"></i>
                            Deposit Amount
                        </h2>

                        <p>
                            Add money to your SmartBank account
                        </p>

                    </div>

                    {/* Deposit Form */}
                    <form onSubmit={handleSubmit(deposit)}>

                        {/* Account Number */}
                        <div className="deposit-field">

                            <label>Account Number</label>

                            <input
                                type="text"
                                value={account?.accountNumber || ""}
                                readOnly
                            />

                        </div>

                        {/* Current Balance */}
                        <div className="deposit-field">

                            <label>Current Balance</label>

                            <input
                                type="text"
                                value={`₹ ${Number(account?.balance || 0).toFixed(2)}`}
                                readOnly
                            />

                        </div>

                        {/* Deposit Amount */}
                        <div className="deposit-field">

                            <label>Amount to Deposit (₹)</label>

                            <input
                                type="number"
                                placeholder="Enter deposit amount"
                                min="1"
                                step="0.01"
                                {...register("depositAmount", {
                                    required: "Please enter deposit amount",
                                    min: {
                                        value: 1,
                                        message: "Deposit amount must be greater than zero"
                                    }
                                })}
                            />

                            {errors.depositAmount && (
                                <small className="deposit-validation">
                                    {errors.depositAmount.message}
                                </small>
                            )}

                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="deposit-error-message">
                                {error}
                            </div>
                        )}

                        {/* Deposit Button */}
                        <button
                            type="submit"
                            className="deposit-button"
                        >
                            <i className="bi bi-plus-circle"></i>
                            Deposit Money
                        </button>

                        <Link to={"/customerDashBoard/" + account.customer.id} className="back-dashboard-link">
                        <i className="bi bi-arrow-left"></i> Back to Customer Dashboard
                        </Link>

                        {/* Success Message */}
                        {message && (
                            <div className="deposit-success">

                                <h4>
                                    <i className="bi bi-check-circle-fill"></i>
                                    {message}
                                </h4>

                                <p>
                                    New Balance:
                                    <strong>
                                        ₹ {Number(account.balance).toFixed(2)}
                                    </strong>
                                </p>

                            </div>
                        )}

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Deposit;
