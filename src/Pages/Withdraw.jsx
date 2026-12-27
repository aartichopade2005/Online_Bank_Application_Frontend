
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useParams } from 'react-router-dom';
import '../Style/Withdraw.css';

function Withdraw() {

    let param = useParams();

    let [account, setAccount] = useState(null);
    let [message, setMessage] = useState("");
    let [error, setError] = useState("");

    let { register, handleSubmit, reset, formState: { errors } } = useForm();

    // Get Account Details
    async function getAccountByAccNo() {
        try {
            let res = await axios.get(
                `http://localhost:8080/account/accNo/${param.accountNumber}`
            );

            console.log(res.data);
            setAccount(res.data);

        } catch (err) {
            console.error(err);
            setError("Unable to load account details.");
        }
    }

    useEffect(() => {
        getAccountByAccNo();
    }, [param.accountNumber]);

    // Withdraw Amount
    async function withdraw(data) {
        try {
            setMessage("");
            setError("");

            let amount = Number(data.amount);

            if (amount <= 0) {
                setError("Please enter a valid withdrawal amount.");
                return;
            }

            if (amount > Number(account.balance)) {
                setError("Insufficient account balance.");
                return;
            }

            let res = await axios.post(
                `http://localhost:8080/TransactionHistory/withdrawal/${param.accountNumber}/${amount}`
            );

            console.log(res.data);

            // Update balance after successful withdrawal
            setAccount(prev => ({
                ...prev,
                balance: Number(prev.balance) - amount
            }));

            setMessage(`₹ ${amount.toFixed(2)} withdrawn successfully!`);

            reset({ amount: "" });

        } catch (err) {
            console.error(err);
            setError("Withdrawal failed. Please try again.");
        }
    }

    if (!account && !error) {
        return <h3 className="withdraw-loading">Loading Account Details...</h3>;
    }

    if (error && !account) {
        return <h3 className="withdraw-error">{error}</h3>;
    }

    return (

        <div className="smartbank-wrapper">

            <div className="withdraw-page">

                <div className="withdraw-card">

                    {/* Heading */}
                    <div className="withdraw-heading">

                        <h2>
                            <i className="bi bi-wallet2"></i>
                            Withdraw Amount
                        </h2>

                        <p>
                            Withdraw money from your SmartBank account
                        </p>

                    </div>

                    <form onSubmit={handleSubmit(withdraw)}>

                        {/* Account Number */}
                        <div className="withdraw-field">

                            <label>Account Number</label>

                            <input
                                type="text"
                                value={account?.accountNumber || ""}
                                readOnly
                            />

                        </div>

                        {/* Current Balance */}
                        <div className="withdraw-field">

                            <label>Current Balance</label>

                            <input
                                type="text"
                                value={`₹ ${Number(account?.balance || 0).toFixed(2)}`}
                                readOnly
                            />

                        </div>

                        {/* Amount */}
                        <div className="withdraw-field">

                            <label>Amount to Withdraw (₹)</label>

                            <input
                                type="number"
                                placeholder="Enter withdrawal amount"
                                min="1"
                                step="0.01"
                                {...register("amount", {
                                    required: "Please enter withdrawal amount",
                                    min: {
                                        value: 1,
                                        message: "Amount must be greater than zero"
                                    }
                                })}
                            />

                            {errors.amount && (
                                <small className="withdraw-validation">
                                    {errors.amount.message}
                                </small>
                            )}

                        </div>

                        {/* Error */}
                        {error && (
                            <div className="withdraw-error-message">
                                {error}
                            </div>
                        )}

                        {/* Withdraw Button */}
                        <button
                            type="submit"
                            className="withdraw-button"
                        >
                            <i className="bi bi-arrow-down-circle"></i>
                            Withdraw Money
                        </button>

                        <Link to={"/customerDashBoard/" + account.customer.id} className="back-dashboard-link">
                        <i className="bi bi-arrow-left"></i> Back to Customer Dashboard
                        </Link>

                        {/* Success Message */}
                        {message && (
                            <div className="withdraw-success">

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

export default Withdraw;
