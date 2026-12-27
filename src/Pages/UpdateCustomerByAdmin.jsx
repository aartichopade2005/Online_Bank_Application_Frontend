
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import '../Style/UpdateCustomerByAdmin.css';

function UpdateCustomerByAdmin()
{
    let param = useParams();
    let navigate = useNavigate();

    let { register, handleSubmit, setValue, watch } = useForm();

    let [custtomer,setCustomer] = useState({
        "firstName" : "",
        "lastName" : "",
        "address" : "",
        "contact" : "",
        "dateOfBirth" : "",
        "email" : "",
        "gender" : "",
        "image" : ""
    });

    // GET customer data by ID
    async function getCustomerById() {
        let res = await axios.get(
            "http://localhost:8080/customer/" + param.custId
        );

        for (let key in res.data) {
            setValue(key, res.data[key]);
        }
    }

    // Call GET method
    useEffect(() => {
        getCustomerById();
    }, []);

    // PUT customer data
    async function onUpdate(data) {
        let res = await axios.put(
            "http://localhost:8080/customer/update/" + param.custId,
            data
        );

        alert("Customer Updated Successfully");
        navigate("/allCustomerDetails");
    }

    return (
        <div className="update-customer-wrapper">

            <div className="update-customer-header">
                <h2>Update Customer Details</h2>
                <p>Admin Panel / Update Customer</p>
            </div>

            <div className="update-customer-content">

                <form
                    className="update-customer-card"
                    onSubmit={handleSubmit(onUpdate)}
                >

                    <div className="update-customer-grid">

                        <div className="update-form-group">
                            <label>First Name</label>
                            <input type="text" {...register("firstName")} />
                        </div>

                        <div className="update-form-group">
                            <label>Last Name</label>
                            <input type="text" {...register("lastName")} />
                        </div>

                        <div className="update-form-group">
                            <label>Address</label>
                            <input type="text" {...register("address")} />
                        </div>

                        <div className="update-form-group">
                            <label>Contact</label>
                            <input type="text" {...register("contact")} />
                        </div>

                        <div className="update-form-group">
                            <label>Email</label>
                            <input type="email" {...register("email")} />
                        </div>

                        <div className="update-form-group">
    <label>Username</label>
    <input type="text" {...register("username")} />
</div>

<div className="update-form-group">
    <label>Password</label>
    <input type="password" {...register("password")} />
</div>

                        <div className="update-form-group">
                            <label>Date Of Birth</label>
                            <input type="date" {...register("dateOfBirth")} />
                        </div>

                        <div className="update-form-group">
                            <label>Gender</label>
                            <input type="text" {...register("gender")} />
                        </div>

                        <div className="update-form-group">
                            <label>Image</label>
                            <input type="text" {...register("image")} />
                        </div>

                    </div>

                    <div className="update-customer-buttons">
                        <button type="submit" className="update-save-btn">
                            Update Customer
                        </button>

                        <button
                            type="button"
                            className="update-cancel-btn"
                            onClick={() => navigate("/allCustomerDetails")}
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default UpdateCustomerByAdmin;
