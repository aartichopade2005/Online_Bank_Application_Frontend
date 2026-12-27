
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../Style/Profile.css';


function Profile() {

  const [customer, setCustomer] = useState({
    id: 0,
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    email: "",
    contact: "",
    username: "",
    address: "",
    aadharCardNo: "",
    panCardNo: "",
    image: ""
});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const param = useParams();

    async function getSingleCustomerData() {
        try {
            const res = await axios.get(`http://localhost:8080/customer/${param.customerId}`);

            console.log("Customer Data:", res.data);
            setCustomer(res.data);

        } catch (err) {
            console.error(err);
            setError("Unable to load customer profile.");
        } finally {
            setLoading(false);
        }
    }

   useEffect(() => {
    getSingleCustomerData();
}, [param.customerId]);

    if (loading) {
        return <h3 className="loading-text">Loading Profile...</h3>;
    }

    if (error) {
        return <h3 className="error-text">{error}</h3>;
    }

    async function onCreateAccountbtn()
    {
      
    navigate("/createAccount/" + customer.id);

      

    }

    return (
        <div className="profile-page">

            <div className="profile-container">

                {/* LEFT PROFILE CARD */}
                <div className="profile-welcome">

                   <div className="profile-avatar">
    {customer.image ? (
        <img
            src={customer.image}
            alt="Customer Profile"
            onError={(e) => {
                e.target.style.display = "none";
            }}
        />
    ) : (
        <i className="bi bi-person-circle"></i>
    )}
</div>

                    <h3>Welcome,</h3>

                    <h2>
                        {customer.firstName} {customer.lastName}
                    </h2>

                </div>

                {/* RIGHT PROFILE DETAILS */}
                <div className="profile-details">

                    <h2 className="profile-heading">
                        <span>👤</span> Your Profile Details
                    </h2>

                    <div className="details-grid">

                        <div className="details-column">

                            <p>
                                <strong>Customer ID</strong>
                                <span>:</span>
                                {customer.id}
                            </p>

                            <p>
                                <strong>First Name</strong>
                                <span>:</span>
                                {customer.firstName}
                            </p>

                            <p>
                                <strong>Last Name</strong>
                                <span>:</span>
                                {customer.lastName}
                            </p>

                            <p>
                                <strong>Email</strong>
                                <span>:</span>
                                {customer.email}
                            </p>

                              <p>
                                <strong>PAN Card No.</strong>
                                <span>:</span>
                                {customer.panCardNo}
                            </p>

                        </div>

                        <div className="details-column">

                            <p>
                                <strong>Contact</strong>
                                <span>:</span>
                                {customer.contact}
                            </p>

                            <p>
                                <strong>Gender</strong>
                                <span>:</span>
                                {customer.gender}
                            </p>

                            <p>
                                <strong>Date of Birth</strong>
                                <span>:</span>
                                {customer.dateOfBirth}
                            </p>

                            <p>
                                <strong>Address</strong>
                                <span>:</span>
                                {customer.address}
                            </p>

                            <p>
                                <strong>Aadhaar Card No.</strong>
                                <span>:</span>
                                {customer.aadharCardNo}
                            </p>
                            
                          

                        </div>

                    </div>

                    {/* PROFILE BUTTONS */}
                    <div className="profile-buttons">

                        <button
                            className="create-account-btn"
                            onClick={onCreateAccountbtn}>
                            <span>＋</span> Create New Account
                        </button>

                        <button
    className="dashboard-btn"
    onClick={() => navigate("/customerDashBoard/" + customer.id)}
>
    <span>▣</span> Customer Dashboard
</button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Profile;
