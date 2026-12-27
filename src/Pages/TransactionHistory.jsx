
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';

import '../Style/TransactionHistory.css';

function TransactionHistory() {

    let param = useParams();
    let navigate = useNavigate();

    let [transactionHistory, setTransactionHistory] = useState([]);
    let [customerId, setCustomerId] = useState(null);
    let [loading, setLoading] = useState(true);
    let [error, setError] = useState("");

    async function getTransactionHistory() {
        try {
            let res = await axios.get(
                `http://localhost:8080/TransactionHistory/accNo/${param.accountNumber}`
            );

            setTransactionHistory(
                Array.isArray(res.data) ? res.data : []
            );
        }
        catch (err) {
            console.log(err);
            setError("Unable to load transaction history.");
        }
        finally {
            setLoading(false);
        }
    }

    async function getAccountDetails() {
        try {
            let res = await axios.get(
                `http://localhost:8080/account/accNo/${param.accountNumber}`
            );

            setCustomerId(res.data.customer?.id);
        }
        catch (err) {
            console.log("Unable to load account details", err);
        }
    }

    useEffect(() => {
        getTransactionHistory();
        getAccountDetails();
    }, [param.accountNumber]);

    function onLogout() {
        if(confirm("Do you Want to logout....!!"))
        {
            navigate("/");
        }
        
    }

    return (
        <div className="smartbank-wrapper transaction-wrapper">

            <div className="transaction-layout">

                {/* Sidebar */}
                <aside className="transaction-sidebar">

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

                        <NavLink
                            to={customerId ? `/customerDashBoard/${customerId}` : "#"}
                            className="sidebar-link"
                        >
                            <i className="bi bi-grid-fill"></i>
                            <span>Dashboard</span>
                        </NavLink>

                        <NavLink
                            to={`/deposit/${param.accountNumber}`}
                            className="sidebar-link"
                        >
                            <i className="bi bi-cash-coin"></i>
                            <span>Deposit</span>
                        </NavLink>

                        <NavLink
                            to={`/withdraw/${param.accountNumber}`}
                            className="sidebar-link"
                        >
                            <i className="bi bi-wallet2"></i>
                            <span>Withdraw</span>
                        </NavLink>

                        <NavLink
                            to={`/transactionHistory/${param.accountNumber}`}
                            className="sidebar-link active-sidebar-link"
                        >
                            <i className="bi bi-receipt"></i>
                            <span>Transaction History</span>
                        </NavLink>

                        <NavLink
                            to={customerId ? `/profile/${customerId}` : "#"}
                            className="sidebar-link"
                        >
                            <i className="bi bi-person-fill"></i>
                            <span>Profile</span>
                        </NavLink>

                        <button
                            className="sidebar-link logout-link"
                            onClick={onLogout}
                        >
                            <i className="bi bi-box-arrow-right"></i>
                            <span>Logout</span>
                        </button>

                    </div>

                </aside>

                {/* Main Content */}
                <main className="transaction-main">

                    <section className="transaction-section">

                        {/* Heading */}
                        <div className="transaction-heading">
                            <h1>Transaction History</h1>
                            <p>View all your banking transactions</p>
                        </div>

                        {/* Account Number */}
                        <div className="account-number-card">
                            <p>Account Number</p>
                            <h3>{param.accountNumber}</h3>
                        </div>

                        {/* Transaction Table */}
                        <div className="transaction-card">

                            <div className="transaction-card-heading">
                                <h2>All Transactions</h2>

                                <span>
                                    {transactionHistory.length} Records
                                </span>
                            </div>

                            {loading ? (
                                <div className="transaction-message">
                                    Loading transactions...
                                </div>
                            ) : error ? (
                                <div className="transaction-message error-message">
                                    {error}
                                </div>
                            ) : transactionHistory.length > 0 ? (

                                <div className="transaction-table-container">

                                    <table className="transaction-table">

                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Type</th>
                                                <th>Amount</th>
                                                <th>Balance After</th>
                                                <th>Transaction Date</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {transactionHistory.map((th) => (

                                                <tr key={th.id}>

                                                    <td>#{th.id}</td>

                                                    <td>
                                                        <span className={
                                                            th.transactionType?.toLowerCase() === "deposit"
                                                                ? "deposit-type"
                                                                : "withdraw-type"
                                                        }>
                                                            {th.transactionType}
                                                        </span>
                                                    </td>

                                                    <td className="amount-cell">
                                                        ₹{Number(th.amount).toLocaleString('en-IN')}
                                                    </td>

                                                    <td>
                                                        ₹{Number(th.balanceAfter).toLocaleString('en-IN')}
                                                    </td>

                                                    <td>{th.transactionDate}</td>

                                                </tr>
                                            ))}
                                        </tbody>

                                    </table>

                                </div>

                            ) : (
                                <div className="transaction-message">
                                    <i className="bi bi-inbox"></i>
                                    <h3>No Transaction History Found</h3>
                                    <p>You have not made any transactions yet.</p>
                                </div>
                            )}

                        </div>

                    </section>

                </main>

            </div>

        </div>
    );
}

export default TransactionHistory;
