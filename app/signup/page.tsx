"use client";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
import Toast from '../Components/Toast/Toast';
import "./Login.css"
import { toast } from 'react-toastify';
import { buildAuthUrl } from '../Utils/api';

const SignUp = () => {
    const [signupData, setsignupData] = useState({ email: '', password: '', username: '' });

    const handleLoginSubmit = async (event: any) => {
        event.preventDefault();
        try {
            console.log(JSON.stringify(signupData))
            const response = await fetch(buildAuthUrl('register/'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Authorization': process.env.NEXT_PUBLIC_APIKEY || '',
                },
                credentials: 'include',
                body: JSON.stringify({
                    UserName: signupData.username,
                    Email: signupData.email,
                    Password: signupData.password,
                }),
            });
            // console.log(response.text())
            if (response.ok) {
                const data = await response.json();
                console.log(data); // Handle successful login response
                if (data.success) {
                    toast.success("Signup Successfull");
                    window.location.href = '/login'
                    // console.log("Here");
                }
            } else {
                toast.error("Invalid email or password");
            }
        } catch (error) {
            console.error('Error logging in:', error);
            toast.error("Somthing went wrong");
        }
    };

    const handleInputChange = (event: any) => {
        const { name, value } = event.target;
        setsignupData({ ...signupData, [name]: value });
        console.log(name, ":", value);
    };

    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.min.js");
    }, []);


    return (
        <div
            className="container-fluid gradient-form"
            style={{ backgroundColor: '#eee' }}
        >
            <div className="row mt-2 d-flex">
                <div className="col-xxl">
                    <div className="card rounded-3 text-black">
                        <div className="row overflow-y-scroll vh-100 g-0">
                            <div className="col-lg-5">
                                <div className="card-body p-md-5 mx-md-4">
                                    <div className="text-center">
                                        <img
                                            src="TantraSYNC.png"
                                            style={{ width: '185px' }}
                                            alt="logo" />
                                        <h4 className="mt-1 mb-5 pb-1">We are The TantraSYNC Team</h4>
                                    </div>

                                    <form method="post">
                                        <p>Please login to your account</p>

                                        <div data-mdb-input-init className="form-outline mb-4">
                                            <label className="form-label" htmlFor="form2Example11"
                                            >Username:</label>
                                            <input
                                                onChange={handleInputChange}
                                                type="username"
                                                name="username"
                                                id="form2Example11"
                                                className="form-control form-control-lg"
                                                placeholder="Username" />
                                        </div>

                                        <div data-mdb-input-init className="form-outline mb-4">
                                            <label className="form-label" htmlFor="form2Example11"
                                            >Email</label>
                                            <input
                                                onChange={handleInputChange}
                                                type="email"
                                                name="email"
                                                id="form2Example12"
                                                className="form-control form-control-lg"
                                                placeholder="Phone number or email address" />
                                        </div>

                                        <div data-mdb-input-init className="form-outline mb-4">
                                            <input
                                                onChange={handleInputChange}
                                                type="password"
                                                name="password"
                                                id="form2Example22"
                                                className="form-control form-control-lg" />
                                            <label className="form-label" htmlFor="form2Example22"
                                            >Password</label>
                                        </div>

                                        <div className="text-center pt-1 mb-5 pb-1">
                                            <button
                                                data-mdb-button-init
                                                data-mdb-ripple-init
                                                className="btn btn-primary btn-block fa-lg gradient-custom mb-3"
                                                type="button"
                                                onClick={handleLoginSubmit}
                                            >
                                                Sign Up
                                            </button>
                                            <a className="text-muted" href="#!">Forgot password?</a>
                                        </div>

                                        <div
                                            className="d-flex align-items-center justify-content-center pb-4"
                                        >
                                            <p className="mb-0 me-2">Don't have an account?</p>
                                            <button
                                                type="button"
                                                data-mdb-button-init
                                                data-mdb-ripple-init
                                                className="btn btn-outline-danger"
                                            >
                                                Create new
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                            <div className="col-lg-7 d-flex align-items-center gradient-custom-2" style={{ borderRadius: '14px' }}>
                                <div className="text-white px-3 py-4 p-md-5 mx-md-4">
                                    <h4 className="mb-4">We are more than just a company</h4>
                                    <p className="small mb-0">
                                        <b>
                                            Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                                            sed do eiusmod tempor incididunt ut labore et dolore magna
                                            aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                                            ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                        </b>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
