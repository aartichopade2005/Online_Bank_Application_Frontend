
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import '../Style/AdminDashBoard.css';
import { NavLink, useNavigate } from 'react-router-dom';

function AdminDashBoard() {

    let [totalCustomer, setTotalCustomer] = useState(0);
    let [totalAccount, setTotalAccount] = useState(0);
    let [allAccount, setAllAccount] = useState([]);
    let [search, setSearch] = useState("");

    let navigate = useNavigate();

    async function getTotalCustomer() {
        let res = await axios.get("http://localhost:8080/admin/totalCutomer");
        setTotalCustomer(res.data);
    }

    async function getTotalAccount() {
        let res = await axios.get("http://localhost:8080/admin/totalAccount");
        setTotalAccount(res.data);
    }

    async function getAllAccount() {
        let res = await axios.get("http://localhost:8080/admin/account");

        console.log(res.data);

        setAllAccount(Array.isArray(res.data) ? res.data : []);
    }

    useEffect(() => {
        getTotalCustomer();
        getTotalAccount();
        getAllAccount();
    }, []);

    let filteredAccounts = allAccount.filter((acc) =>
        String(acc.accountNumber).includes(search) ||
        (acc.customer?.firstName + " " + acc.customer?.lastName)
            .toLowerCase()
            .includes(search.toLowerCase())
    );

     async function deleteByAccount(accountNumber)
     {
      if(confirm("Do yo want to delete Account....!!"))
      {
        let res = await axios.delete("http://localhost:8080/account/delete/"+ accountNumber)
      }
     }

     function logout()
     {
        if(confirm("do you want to logout...!!"))
            {
                navigate("/")
            }
     }

    return (
        <div className="smartbank-wrapper admin-wrapper">

            {/* Header */}
            <div className="admin-header">
                <h2>Admin Dashboard</h2>
            </div>

            <div className="admin-layout">

                {/* Sidebar */}
              <div className="admin-sidebar">

    <div className="sidebar-header">

        <div className="sidebar-logo">
            <i className="bi bi-bank"></i>
        </div>

        <div>
            <h3>SmartBank</h3>
            <p>MY BANKING</p>
        </div>

    </div>

    {/* Keep your existing sidebar navigation links below */}

{/* </div> */}

    <NavLink to="/adminDashBoard" className="admin-menu">
        <i className="bi bi-search"></i>
        Search Customer
    </NavLink>

  <NavLink to="/allCustomerDetails" className="admin-menu">
    <i className="bi bi-people"></i>
    All Customer Details
</NavLink>

    <div
        className="admin-menu"
        onClick={() => logout(
            
        )  }
    >
        <i className="bi bi-box-arrow-right"></i>
        Logout
    </div>

</div>
                {/* Main Content */}
                <div className="admin-content">

                    {/* Total Cards */}
                    <div className="admin-stats">

                        <div className="admin-stat-card">
                            <p>Total Customers</p>
                            <h2>{totalCustomer}</h2>
                        </div>

                        <div className="admin-stat-card">
                            <p>Total Accounts</p>
                            <h2>{totalAccount}</h2>
                        </div>

                    </div>

                    {/* Search Customer */}
                    <div className="admin-search-card">

                        <h3>Search Customer</h3>

                        <div className="admin-search-box">
                            <input
                                type="text"
                                placeholder="Enter account number or name"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                            <button type="button">
                                <i className="bi bi-search"></i> Search
                            </button>
                        </div>

                    </div>

                    {/* Recent Customers */}
                    
<div className="admin-table-card">

    <h3>All Account Details</h3>

    <div className="table-responsive">
        <table className="admin-table">

            <thead>
                <tr>
                    <th>Id</th>
                    <th>Account Number</th>
                    <th>Account Type</th>
                    <th>Balance</th>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Gender</th>
                    <th >Action</th>
                </tr>
            </thead>

            <tbody>
                {
                    filteredAccounts.map((allAcc, i) => (
                        <tr key={allAcc.id}>
                            <td>{allAcc.customer?.id}</td>
                            <td>{allAcc.accountNumber}</td>
                            <td>{allAcc.accountType}</td>
                            <td>₹{allAcc.balance}</td>

                            <td>
                                {allAcc.customer?.firstName}{" "}
                                {allAcc.customer?.lastName}
                            </td>

                            <td>{allAcc.customer?.contact}</td>
                            <td>{allAcc.customer?.gender}</td>

                         

                            <td>
                                <button
                                    className="admin-delete-btn"
                                    onClick={() => deleteByAccount(allAcc.accountNumber)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))
                }

                {filteredAccounts.length === 0 && (
                    <tr>
                        <td colSpan="9">No Account Found</td>
                    </tr>
                )}

            </tbody>
        </table>
    </div>
</div>

                </div>

            </div>

        </div>
    );
}

export default AdminDashBoard;
