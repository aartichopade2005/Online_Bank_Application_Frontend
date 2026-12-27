
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import '../Style/CustomerDashBoard.css';

function CustomerDashBoard() {

    const param = useParams();
    const navigate = useNavigate();

    const [accountData, setAccountData] = useState([]);
    const [accountDetails, setAccountDetails] = useState(null);
    const [selectedAccount, setSelectedAccount] = useState("");
    const [loading, setLoading] = useState(true);
    const [showAccounts, setShowAccounts] = useState(false);

    // Get all accounts of this customer
    async function onAccountDetails() {
        try {
            const res = await axios.get(
                `http://localhost:8080/account/${param.customerId}`
            );

            console.log("All Accounts:", res.data);
           
            
            
            setAccountData(res.data);

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        onAccountDetails();
    }, [param.customerId]);

    // Get details of selected account
    async function onAccountNumber(accountNumber) {

        setSelectedAccount(accountNumber);
        setAccountDetails(null);

        try {
            const res = await axios.get(
                `http://localhost:8080/account/accNo/${accountNumber}`
            );

            console.log("Selected Account:", res.data);
            setAccountDetails(res.data);

        } catch (error) {
            console.log(error);
        }
    }

    function onLogout() {
        if(confirm("Do want to logout...!!"))
        {
            navigate('/');
        }
        
    }

    return (
       
        <div className="dashboard-page">

            {/* TOP HEADER */}
            <div className="dashboard-header">
                <h2>Customer Dashboard</h2>
            </div>

            <div className="dashboard-layout">

                {/* LEFT SIDEBAR */}
                <aside className="dashboard-sidebar">

                    <div className="sidebar-header">
    <div className="sidebar-logo">
        <i className="bi bi-bank"></i>
    </div>

    <div>
        <h3>SmartBank</h3>
        <p>MY BANKING</p>
    </div>
</div>

                    <div className="sidebar-menu">

                        <button className="sidebar-link active">
                            <i className="bi bi-grid-fill"></i>
                            Dashboard
                        </button>

                        <button
                            className="sidebar-link"
                            onClick={() => navigate(`/deposit/${accountDetails.accountNumber}`)}
                            disabled={!accountDetails}
                        >
                            <i className="bi bi-cash-coin"></i>
                            Deposit
                        </button>

                        <button
                            className="sidebar-link"
                            onClick={() => navigate(`/withdraw/${accountDetails.accountNumber}`)}
                            disabled={!accountDetails}
                        >
                            <i className="bi bi-wallet2"></i>
                            Withdraw
                        </button>

                        <button
                            className="sidebar-link"
                            onClick={() => navigate(`/transactionHistory/${accountDetails.accountNumber}`)}
                            disabled={!accountDetails}
                        >
                            <i className="bi bi-receipt"></i>
                            Transaction History
                        </button>

                       <button className="sidebar-link" onClick={() => navigate(`/profile/${param.customerId}`)}
>
    <i className="bi bi-person-fill"></i>
    Profile
</button>

                        <button
                            className="sidebar-link logout-link"
                            onClick={onLogout}
                        >
                            <i className="bi bi-box-arrow-right"></i>
                            Logout
                        </button>

                    </div>

                    {/* ACCOUNT SELECTION */}
                   
{/* ACCOUNT DROPDOWN */}

<div className="account-selection">

    <button
        className="account-dropdown-btn"
        onClick={() => setShowAccounts(!showAccounts)}
    >
        <span>
            <i className="bi bi-bank"></i>
            Select Your Account
        </span>

        <i className={`bi ${showAccounts
            ? "bi-chevron-up"
            : "bi-chevron-down"}`}>
        </i>
    </button>

    {showAccounts && (

        <div className="account-dropdown-list">

            {loading && <p>Loading accounts...</p>}

            {!loading && accountData.length === 0 &&
                <p>No accounts found.</p>
            }

            {accountData.map((acc) => (

                <label
                    className="account-radio"
                    key={acc.id}
                >

                    <input
                        type="radio"
                        name="accountNumber"
                        value={acc.accountNumber}
                        checked={
                            selectedAccount === acc.accountNumber
                        }
                        onChange={() => {
                            onAccountNumber(acc.accountNumber);
                            setShowAccounts(false);
                        }}
                    />

                    <span>
                        {acc.accountNumber}
                        <small>{acc.accountType}</small>
                    </span>

                </label>

            ))}

        </div>
    )}

</div>


                </aside>

                {/* RIGHT MAIN CONTENT */}
                <main className="dashboard-content">

                    {/* WELCOME */}
                    <div className="dashboard-welcome">
                       <h4>Welcome, {accountDetails?.customer?.firstName} {accountDetails?.customer?.lastName}</h4>
                        <div className="welcome-user-icon">
                            <i className="bi bi-person-circle"></i>
                        </div>
                    </div>

                    {!accountDetails ? (

                        <div className="select-account-message">
                            <i className="bi bi-bank"></i>
                            <h4>Select Your Account</h4>
                            <p>
                                Choose an account from the left side
                                to view your account details.
                            </p>
                        </div>

                    ) : (

                        <>
                            {/* ACCOUNT INFORMATION */}
                            <div className="account-info-grid">

                                <div className="account-info-card">
                                    <p>Account Number</p>
                                    <h5>{accountDetails.accountNumber}</h5>
                                </div>

                                <div className="account-info-card">
                                    <p>Account Type</p>
                                    <h5>{accountDetails.accountType}</h5>
                                </div>

                            </div>

                            {/* CURRENT BALANCE */}
                            <div className="balance-card">
                                <p>Current Balance</p>
                                <h2>
                                    ₹ {Number(accountDetails.balance || 0)
                                        .toLocaleString('en-IN', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                </h2>
                            </div>

                            {/* QUICK ACTIONS */}
                            <div className="quick-actions">

                                <h4>Quick Actions</h4>

                                <div className="quick-action-buttons">

                                    <button
                                        className="deposit-action"
                                        onClick={() =>
                                            navigate(`/deposit/${accountDetails.accountNumber}`)
                                        }
                                    >
                                        <i className="bi bi-plus-circle"></i>
                                        Deposit
                                    </button>

                                    <button
                                        className="withdraw-action"
                                        onClick={() =>
                                            navigate(`/withdraw/${accountDetails.accountNumber}`)
                                        }
                                    >
                                        <i className="bi bi-dash-circle"></i>
                                        Withdraw
                                    </button>

                                </div>

                            </div>
                        </>
                    )}

                </main>

            </div>
            

        </div>
         
    );
}

export default CustomerDashBoard;
