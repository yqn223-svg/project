import {Container, Row, Col, FormGroup, Label, Input, Button} from 'reactstrap';
import Logo from '../assets/logo.png';
import { UserSchemaValidaton } from "../validations/UserSchemaValidation";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUser } from '../features/UserSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addUser } from "../features/UserSlice";
import { MdOutlineEmail , MdOutlineLock} from "react-icons/md";


const Login = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const dispatch = useDispatch();
    const user = useSelector((state) => state.users.user);
    const isSuccess = useSelector((state) => state.users.isSuccess);
    const isError = useSelector((state) => state.users.isError);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit: submitForm,
        formState: { errors }
    } = useForm({ resolver: yupResolver(UserSchemaValidaton) });

    const validate = () => {
        dispatch(getUser({ email, password }));
    };

    useEffect(() => {
        if (user && isSuccess) navigate("/home");
        if (isError) navigate("/");
    }, [user, isSuccess, isError]);

    return (
        <div className="login-wrapper">
            <Container fluid className="d-flex justify-content-center align-items-center vh-100">
                <Row>
                    <Col>
                        <form className="login-box shadow">

                            <img src={Logo} alt="logo" className="login-logo" />

                            <h2 className="login-title">Login</h2>
                            <h1 className="login-sub">Start Your Journey</h1>

                            <FormGroup className="input-group-custom">
                                <span className="icon"><MdOutlineEmail /></span>
                                <input
                                    {...register('email', {
                                        value: email,
                                        onChange: (e) => setEmail(e.target.value)
                                    })}
                                    placeholder="Enter your email ..."
                                    type="email"
                                    className="input-field"
                                />
                            </FormGroup>


                            <p className="error">{errors.email?.message}</p>

                            
                            <FormGroup className="input-group-custom">
                                <span className="icon"><MdOutlineLock /></span>
                                <input
                                    {...register('password', {
                                        value: password,
                                        onChange: (e) => setPassword(e.target.value)
                                    })}
                                    placeholder="Enter your password ..."
                                    type="password"
                                    className="input-field"
                                />
                            </FormGroup>
                            
                            <p className="error">{errors.password?.message}</p>

                            
                            <Button
                                onClick={submitForm(validate)}
                                className="login-btn"
                            >
                                Login
                            </Button>

                            <p className="forgot-pwd">
                                Forgot password? <Link to="/reset">Reset password</Link>
                            </p>
                        </form>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Login;