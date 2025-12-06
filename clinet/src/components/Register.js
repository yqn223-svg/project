import {
    Container,
    Row,
    Col,
    FormGroup,
    Button
} from "reactstrap";
import Logo from "../assets/logo.png";
import { UserRegisterSchemaValidation } from "../validations/UserRegisterSchemaValidation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { addUser } from "../features/UserSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./Register.css";
import { FaUser ,FaLock } from "react-icons/fa";
import { MdEmail } from "react-icons/md";


const Register = () => {

    const [uname, setUname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState("Admin");

    const dispatch = useDispatch();
    const message = useSelector((state) => state.users.message);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: yupResolver(UserRegisterSchemaValidation) });

    const validate = () => {
        const data = {
            uname,
            email,
            password,
            role,
        };

        dispatch(addUser(data));
        navigate("/");
    };

    return (
        <div className="register-page">

            <Container>
                <Row className="justify-content-center">
                    <Col md="6" lg="5">

                        <form className="register-card text-center" onSubmit={handleSubmit(validate)}>

                            <img src={Logo} alt="Logo" className="logo-img" />

                            <h1 className="title">Register</h1>
                            <h1 className="subtitle">Enter details for registration</h1>

                            <FormGroup className="input-wrapper">
                                <span className="icon"><FaUser /></span>
                                <input
                                    type="text"
                                    placeholder="Enter your name ..."
                                    className="input-box"
                                    {...register("uname")}
                                    value={uname}
                                    onChange={(e) => setUname(e.target.value)}
                                />
                            </FormGroup>
                            <p className="error">{errors.uname?.message}</p>

                            <FormGroup className="input-wrapper">
                                <span className="icon"><MdEmail /></span>
                                <input
                                    type="email"
                                    placeholder="Enter your email ..."
                                    className="input-box"
                                    {...register("email")}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </FormGroup>
                            <p className="error">{errors.email?.message}</p>

                            <FormGroup className="input-wrapper">
                                <span className="icon"><FaLock /></span>
                                <input
                                    type="password"
                                    placeholder="Enter your password ..."
                                    className="input-box"
                                    {...register("password")}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </FormGroup>
                            <p className="error">{errors.password?.message}</p>

                            <FormGroup className="input-wrapper">
                                <span className="icon"><FaLock /></span>
                                <input
                                    type="password"
                                    placeholder="Confirm password..."
                                    className="input-box"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </FormGroup>

                            <FormGroup className="input-wrapper">
                                <select
                                    className="input-box"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                >
                                    <option>Admin</option>
                                    <option>User</option>
                                    <option>Freelancer</option>
                                </select>
                            </FormGroup>

                            <Button className="register-btn" type="submit">
                                Register
                            </Button>

                            <p className="message">{message}</p>

                        </form>
                    </Col>
                </Row>
            </Container>

        </div>
    );
};

export default Register;
