import { Container, Row, Col, FormGroup, Label, Input, Button } from 'reactstrap';
import React from "react";
import Logo from '../assets/logo.png';
import "./Home.css";
import { useNavigate } from "react-router-dom";


function Home() {

    const navigate = useNavigate();

    return (
        <div className="home-container">

            {/* Background Icons */}
            <div className="bg-icon icon1">💰</div>
            <div className="bg-icon icon2">📈</div>
            <div className="bg-icon icon3">📊</div>
            <div className="bg-icon icon4">💹</div>
            <div className="bg-icon icon5">💵</div>



            {/* Main Content */}
            <div className="content">
                <img src={Logo} alt="logo" className="login-logo" />

                <h1 className="title">TADREEJ</h1>
                <h1 className="subtitle">Grow Your Skills. Step by Step.</h1>

                <FormGroup>
                    <button
                        className="register-btn"
                        onClick={() => navigate("/Register")}
                    >
                        Register
                    </button>
                </FormGroup>

                <p className="signin-text">
                    Already have an account?{" "}
                    <span
                        className="signin-link"
                        onClick={() => navigate("/Login")}
                        style={{ cursor: "pointer" }}
                    >
                        Sign in
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Home;
