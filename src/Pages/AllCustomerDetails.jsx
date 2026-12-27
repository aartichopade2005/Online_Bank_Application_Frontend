import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Style/AllCustomerDetails.css';

function AllCustomerDetails() {

    let [allCustomer, setAllCustomer] = useState([]);
    let [search, setSearch] = useState("");

    let navigate = useNavigate();

    async function getAllCustomer() {
        try {
            let res = await axios.get("http://localhost:8080/admin/customer");
            setAllCustomer(Array.isArray(res.data) ? res.data : []);
        }
        catch (error) {
            console.log(error);
            alert("Unable to fetch customer details");
        }
    }

    useEffect(() => {
        getAllCustomer();
    }, []);

    let filteredCustomer = allCustomer.filter((cust) =>
        String(cust.id).includes(search) ||
        (cust.firstName + " " + cust.lastName).toLowerCase().includes(search.toLowerCase()) ||
        String(cust.contact).includes(search) ||
        cust.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="smartbank-wrapper all-customer-wrapper">

            <div className="all-customer-header">
                <h2>All Customer Details</h2>
                <p>Manage all registered SmartBank customers</p>
            </div>

            <div className="all-customer-content">

                <div className="customer-search-card">
                    <input
                        type="text"
                        placeholder="Search by ID, name, contact or email"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <button onClick={() => navigate("/adminDashBoard")}>
                        Back to Dashboard
                    </button>
                </div>

                <div className="all-customer-table-card">

                    <h3>Customer Records</h3>

                    <div className="table-responsive">
                        <table className="all-customer-table">

    <thead>
        <tr>
            <th>ID</th>
            <th>Image</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Date of Birth</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Username</th>
            <th>Address</th>
            <th>Aadhaar Number</th>
            <th>PAN Number</th>
          
            <th>Action</th>
        </tr>
    </thead>

    <tbody>
        {filteredCustomer.map((cust) => (
            <tr key={cust.id}>

                <td>{cust.id}</td>

                <td>
                    {cust.image ? (
                        <img
                            src={cust.image}
                            alt="Customer"
                            className="customer-table-image"
                        />
                    ) : (
                        "No Image"
                    )}
                </td>

                <td>{cust.firstName}</td>
                <td>{cust.lastName}</td>
                <td>{cust.dateOfBirth}</td>
                <td>{cust.gender}</td>
                <td>{cust.email}</td>
                <td>{cust.contact}</td>
                <td>{cust.username}</td>
                <td>{cust.address}</td>

                <td>
                    {cust.aadharCardNo
                        ? "XXXX-XXXX-" + cust.aadharCardNo.slice(-4)
                        : "Not Available"}
                </td>

                <td>
                    {cust.panCardNo
                        ? "XXXXX" + cust.panCardNo.slice(-5)
                        : "Not Available"}
                </td>


                <td>
                    <button
                        className="customer-update-btn"
                        onClick={() =>
                            navigate("/UpdateCustomerByAdmin/" + cust.id)
                        }
                    >
                        Update
                    </button>
                </td>

            </tr>
        ))}

        {filteredCustomer.length === 0 && (
            <tr>
                <td colSpan="14">No Customer Found</td>
            </tr>
        )}

    </tbody>
</table>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default AllCustomerDetails;