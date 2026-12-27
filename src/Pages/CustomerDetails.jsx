
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../Style/CustomerDetails.css';

function CustomerDetails() {

    let param = useParams();
    let navigate = useNavigate();

    let [allDataByAccNo, setAllDataByAccNo] = useState(null);

    async function getAllDataByAccountNo() {
        try {
            let res = await axios.get(
                "http://localhost:8080/account/accNo/" + param.accountNumber
            );

            setAllDataByAccNo(res.data);

        } catch (error) {
            console.log(error);
            alert("Customer Details Not Found");
        }
    }

    useEffect(() => {
        getAllDataByAccountNo();
    }, []);

    if (!allDataByAccNo) {
        return <h3>Loading Customer Details...</h3>;
    }

    let customer = allDataByAccNo.customer;

    return (
        <div className="smartbank-wrapper customer-details-wrapper">

            <div className="details-header">
                <h2>Customer Details (Admin)</h2>
            </div>

            <div className="details-section">

                <div className="details-card">

                    <h3>Customer Details</h3>

                    <div className="details-list">

                        <div className="details-row">
                            <label>Account Number</label>
                            <span>{allDataByAccNo.accountNumber}</span>
                        </div>

                        <div className="details-row">
                            <label>Full Name</label>
                            <span>{customer?.firstName} {customer?.lastName}</span>
                        </div>

                        <div className="details-row">
                            <label>Date of Birth</label>
                            <span>{customer?.dateOfBirth}</span>
                        </div>

                        <div className="details-row">
                            <label>Gender</label>
                            <span>{customer?.gender}</span>
                        </div>

                        <div className="details-row">
                            <label>Contact Number</label>
                            <span>{customer?.contact}</span>
                        </div>

                        <div className="details-row">
                            <label>Email</label>
                            <span>{customer?.email}</span>
                        </div>

                        <div className="details-row">
                            <label>Aadhaar Number</label>
                            <span>{customer?.aadharCardNo}</span>
                        </div>

                        <div className="details-row">
    <label>PAN Card Number</label>
    <span>{customer?.panCardNo}</span>
</div>

                        <div className="details-row">
                            <label>Address</label>
                            <span>{customer?.address}</span>
                        </div>

                        <div className="details-row">
                            <label>Account Type</label>
                            <span>{allDataByAccNo.accountType}</span>
                        </div>

                       

                        <div className="details-row">
                            <label>Balance</label>
                            <span>₹ {allDataByAccNo.balance}</span>
                        </div>

                    </div>

                    <div className="details-buttons">

                        <button
                            className="details-update-btn"
                            onClick={() =>
                                navigate("/UpdateCustomerByAdmin/" + param.accountNumber)
                            }
                        >
                            Update Details
                        </button>

                        <button
                            className="details-back-btn"
                            onClick={() => navigate("/adminDashBoard")}
                        >
                            Back
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default CustomerDetails;
